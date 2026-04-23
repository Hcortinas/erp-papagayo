from sqlalchemy import Column, Integer, String, Date, DateTime, Text, Enum, ForeignKey
from sqlalchemy.orm import relationship
from app.core.database import Base
import enum


class PrioridadOT(str, enum.Enum):
    urgente = "urgente"
    alta = "alta"
    media = "media"
    normal = "normal"


class EstatusOT(str, enum.Enum):
    nueva = "nueva"
    asignada = "asignada"
    en_proceso = "en_proceso"
    esperando_pieza = "esperando_pieza"
    completada = "completada"
    cancelada = "cancelada"


class OrdenTrabajo(Base):
    __tablename__ = "ordenes_trabajo"

    id = Column(Integer, primary_key=True, index=True)
    numero_ot = Column(String(20), unique=True, nullable=False)
    descripcion = Column(String(255), nullable=False)
    ubicacion = Column(String(150), nullable=False)
    prioridad = Column(Enum(PrioridadOT), default=PrioridadOT.normal)
    estatus = Column(Enum(EstatusOT), default=EstatusOT.nueva)
    tecnico_asignado = Column(String(150), nullable=True)
    fecha_reporte = Column(Date, nullable=False)
    fecha_cierre = Column(Date, nullable=True)
    observaciones = Column(Text, nullable=True)
    tipo = Column(String(50), default="correctivo")  # correctivo | preventivo


class Activo(Base):
    __tablename__ = "activos"

    id = Column(Integer, primary_key=True, index=True)
    codigo = Column(String(30), unique=True, nullable=False)
    nombre = Column(String(150), nullable=False)
    ubicacion = Column(String(150))
    marca = Column(String(100))
    modelo = Column(String(100))
    numero_serie = Column(String(100))
    fecha_adquisicion = Column(Date)
    estado = Column(String(50), default="operativo")
