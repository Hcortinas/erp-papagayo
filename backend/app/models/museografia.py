from sqlalchemy import Column, Integer, String, Date, Text, Enum, Boolean
from app.core.database import Base
import enum


class TipoExhibicion(str, enum.Enum):
    permanente = "permanente"
    temporal = "temporal"
    itinerante = "itinerante"


class EstatusExhibicion(str, enum.Enum):
    planeacion = "planeacion"
    en_montaje = "en_montaje"
    abierta = "abierta"
    en_restauracion = "en_restauracion"
    cerrada = "cerrada"


class Exhibicion(Base):
    __tablename__ = "exhibiciones"

    id = Column(Integer, primary_key=True, index=True)
    clave = Column(String(20), unique=True, nullable=False)
    nombre = Column(String(200), nullable=False)
    sala = Column(String(100), nullable=False)
    responsable = Column(String(150))
    tipo = Column(Enum(TipoExhibicion), default=TipoExhibicion.permanente)
    estatus = Column(Enum(EstatusExhibicion), default=EstatusExhibicion.planeacion)
    descripcion = Column(Text, nullable=True)
    fecha_apertura = Column(Date, nullable=True)
    fecha_cierre = Column(Date, nullable=True)
    num_piezas = Column(Integer, default=0)


class Sala(Base):
    __tablename__ = "salas"

    id = Column(Integer, primary_key=True, index=True)
    clave = Column(String(20), unique=True, nullable=False)
    nombre = Column(String(150), nullable=False)
    capacidad = Column(Integer)
    area_m2 = Column(Integer)
    activa = Column(Boolean, default=True)
