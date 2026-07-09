from sqlalchemy import Column, Integer, String, Text, Date, Time, ForeignKey
from sqlalchemy.orm import relationship

from app.database.base import Base


class Interaction(Base):
    __tablename__ = "interactions"

    id = Column(Integer, primary_key=True, index=True)

    hcp_id = Column(Integer, ForeignKey("hcps.id"))

    interaction_type = Column(String)

    interaction_date = Column(Date)
    interaction_time = Column(Time)

    attendees = Column(Text)

    topics = Column(Text)

    materials_shared = Column(Text)

    samples_distributed = Column(Text)

    sentiment = Column(String)

    outcome = Column(Text)

    summary = Column(Text)

    hcp = relationship("HCP", back_populates="interactions")

    followups = relationship(
        "FollowUp",
        back_populates="interaction",
        cascade="all, delete-orphan",
    )