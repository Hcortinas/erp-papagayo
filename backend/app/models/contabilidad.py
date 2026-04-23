from sqlalchemy import Column, Integer, String, Date, Numeric, ForeignKey, Enum, Text
from sqlalchemy.orm import relationship
from app.core.database import Base
import enum


class EstatusPoliza(str, enum.Enum):
    borrador = "borrador"
    en_revision = "en_revision"
    autorizado = "autorizado"
    rechazado = "rechazado"
    pagado = "pagado"


class TipoPoliza(str, enum.Enum):
    ingreso = "ingreso"
    egreso = "egreso"
    diario = "diario"
    transferencia = "transferencia"


class Poliza(Base):
    __tablename__ = "polizas"

    id = Column(Integer, primary_key=True, index=True)
    folio = Column(String(30), unique=True, nullable=False)
    tipo = Column(Enum(TipoPoliza), nullable=False)
    concepto = Column(String(255), nullable=False)
    area = Column(String(100), nullable=False)
    importe = Column(Numeric(14, 2), nullable=False)
    fecha = Column(Date, nullable=False)
    estatus = Column(Enum(EstatusPoliza), default=EstatusPoliza.borrador)
    observaciones = Column(Text, nullable=True)
    elaboro = Column(String(150))
    autorizo = Column(String(150), nullable=True)


class Presupuesto(Base):
    __tablename__ = "presupuestos"

    id = Column(Integer, primary_key=True, index=True)
    anio = Column(Integer, nullable=False)
    area = Column(String(100), nullable=False)
    monto_asignado = Column(Numeric(14, 2), nullable=False)
    monto_ejercido = Column(Numeric(14, 2), default=0)
    monto_comprometido = Column(Numeric(14, 2), default=0)

    @property
    def monto_disponible(self):
        return float(self.monto_asignado) - float(self.monto_ejercido) - float(self.monto_comprometido)

    @property
    def porcentaje_ejercido(self):
        if self.monto_asignado == 0:
            return 0
        return round((float(self.monto_ejercido) / float(self.monto_asignado)) * 100, 1)
