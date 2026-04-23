from sqlalchemy import Column, Integer, String, Date, Boolean, Numeric, ForeignKey, Enum
from sqlalchemy.orm import relationship
from app.core.database import Base
import enum


class TipoContrato(str, enum.Enum):
    base = "base"
    contrato = "contrato"
    honorarios = "honorarios"
    confianza = "confianza"


class EstatusEmpleado(str, enum.Enum):
    activo = "activo"
    baja = "baja"
    licencia = "licencia"
    suspendido = "suspendido"


class Empleado(Base):
    __tablename__ = "empleados"

    id = Column(Integer, primary_key=True, index=True)
    numero_empleado = Column(String(20), unique=True, nullable=False)
    nombre = Column(String(100), nullable=False)
    apellido_paterno = Column(String(100), nullable=False)
    apellido_materno = Column(String(100))
    area = Column(String(100), nullable=False)
    puesto = Column(String(150), nullable=False)
    tipo_contrato = Column(Enum(TipoContrato), default=TipoContrato.base)
    estatus = Column(Enum(EstatusEmpleado), default=EstatusEmpleado.activo)
    fecha_ingreso = Column(Date, nullable=False)
    fecha_baja = Column(Date, nullable=True)
    salario_mensual = Column(Numeric(12, 2), nullable=False)
    email = Column(String(150), unique=True)
    telefono = Column(String(20))
    curp = Column(String(18), unique=True)
    rfc = Column(String(13), unique=True)
    activo = Column(Boolean, default=True)

    @property
    def nombre_completo(self):
        return f"{self.nombre} {self.apellido_paterno} {self.apellido_materno or ''}".strip()
