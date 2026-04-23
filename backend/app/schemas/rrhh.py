from pydantic import BaseModel, EmailStr
from datetime import date
from decimal import Decimal
from typing import Optional
from app.models.rrhh import TipoContrato, EstatusEmpleado


class EmpleadoBase(BaseModel):
    numero_empleado: str
    nombre: str
    apellido_paterno: str
    apellido_materno: Optional[str] = None
    area: str
    puesto: str
    tipo_contrato: TipoContrato = TipoContrato.base
    estatus: EstatusEmpleado = EstatusEmpleado.activo
    fecha_ingreso: date
    salario_mensual: Decimal
    email: Optional[str] = None
    telefono: Optional[str] = None
    curp: Optional[str] = None
    rfc: Optional[str] = None


class EmpleadoCreate(EmpleadoBase):
    pass


class EmpleadoUpdate(BaseModel):
    nombre: Optional[str] = None
    apellido_paterno: Optional[str] = None
    apellido_materno: Optional[str] = None
    area: Optional[str] = None
    puesto: Optional[str] = None
    tipo_contrato: Optional[TipoContrato] = None
    estatus: Optional[EstatusEmpleado] = None
    salario_mensual: Optional[Decimal] = None
    email: Optional[str] = None
    telefono: Optional[str] = None


class EmpleadoOut(EmpleadoBase):
    id: int
    activo: bool
    nombre_completo: str

    class Config:
        from_attributes = True
