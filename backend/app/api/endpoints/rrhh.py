from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.core.auth import get_current_user
from app.models.rrhh import Empleado
from app.schemas.rrhh import EmpleadoCreate, EmpleadoUpdate, EmpleadoOut

router = APIRouter(prefix="/api/rrhh", tags=["Recursos Humanos"])


@router.get("/empleados", response_model=List[EmpleadoOut])
def listar_empleados(
    skip: int = 0,
    limit: int = 100,
    area: str = None,
    estatus: str = None,
    db: Session = Depends(get_db),
    current_user: str = Depends(get_current_user),
):
    query = db.query(Empleado).filter(Empleado.activo == True)
    if area:
        query = query.filter(Empleado.area == area)
    if estatus:
        query = query.filter(Empleado.estatus == estatus)
    return query.offset(skip).limit(limit).all()


@router.get("/empleados/{empleado_id}", response_model=EmpleadoOut)
def obtener_empleado(
    empleado_id: int,
    db: Session = Depends(get_db),
    current_user: str = Depends(get_current_user),
):
    empleado = db.query(Empleado).filter(Empleado.id == empleado_id).first()
    if not empleado:
        raise HTTPException(status_code=404, detail="Empleado no encontrado")
    return empleado


@router.post("/empleados", response_model=EmpleadoOut, status_code=status.HTTP_201_CREATED)
def crear_empleado(
    data: EmpleadoCreate,
    db: Session = Depends(get_db),
    current_user: str = Depends(get_current_user),
):
    existente = db.query(Empleado).filter(
        Empleado.numero_empleado == data.numero_empleado
    ).first()
    if existente:
        raise HTTPException(status_code=400, detail="Número de empleado ya existe")
    empleado = Empleado(**data.model_dump())
    db.add(empleado)
    db.commit()
    db.refresh(empleado)
    return empleado


@router.put("/empleados/{empleado_id}", response_model=EmpleadoOut)
def actualizar_empleado(
    empleado_id: int,
    data: EmpleadoUpdate,
    db: Session = Depends(get_db),
    current_user: str = Depends(get_current_user),
):
    empleado = db.query(Empleado).filter(Empleado.id == empleado_id).first()
    if not empleado:
        raise HTTPException(status_code=404, detail="Empleado no encontrado")
    for field, value in data.model_dump(exclude_unset=True).items():
        setattr(empleado, field, value)
    db.commit()
    db.refresh(empleado)
    return empleado


@router.delete("/empleados/{empleado_id}", status_code=status.HTTP_204_NO_CONTENT)
def baja_empleado(
    empleado_id: int,
    db: Session = Depends(get_db),
    current_user: str = Depends(get_current_user),
):
    empleado = db.query(Empleado).filter(Empleado.id == empleado_id).first()
    if not empleado:
        raise HTTPException(status_code=404, detail="Empleado no encontrado")
    empleado.activo = False
    db.commit()


@router.get("/stats")
def stats_rrhh(
    db: Session = Depends(get_db),
    current_user: str = Depends(get_current_user),
):
    from app.models.rrhh import EstatusEmpleado
    total = db.query(Empleado).filter(Empleado.activo == True).count()
    activos = db.query(Empleado).filter(
        Empleado.estatus == EstatusEmpleado.activo, Empleado.activo == True
    ).count()
    return {"total": total, "activos": activos}
