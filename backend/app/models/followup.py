from sqlalchemy import Column, Integer, Date, Time, String, ForeignKey
from sqlalchemy.orm import relationship

from app.database.base import Base


class FollowUp(Base):
    __tablename__ = "followups"

    id = Column(Integer, primary_key=True)

    interaction_id = Column(
        Integer,
        ForeignKey("interactions.id"),
    )

    followup_date = Column(Date)

    followup_time = Column(Time)

    status = Column(String)

    interaction = relationship(
        "Interaction",
        back_populates="followups",
    )