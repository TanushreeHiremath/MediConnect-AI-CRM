from sqlalchemy import Column, Integer, Text, DateTime
from datetime import datetime

from app.database.base import Base


class ChatHistory(Base):
    __tablename__ = "chat_history"

    id = Column(Integer, primary_key=True)

    user_message = Column(Text)

    assistant_message = Column(Text)

    created_at = Column(
        DateTime,
        default=datetime.utcnow,
    )