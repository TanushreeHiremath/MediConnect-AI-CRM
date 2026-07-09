from sqlalchemy.orm import Session

from app.models.followup import FollowUp


class FollowupService:

    @staticmethod
    def create_followup(db: Session, data: dict):

        followup = FollowUp(**data)

        db.add(followup)

        db.commit()

        db.refresh(followup)

        return followup