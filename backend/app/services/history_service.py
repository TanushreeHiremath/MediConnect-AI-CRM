from sqlalchemy.orm import Session

from app.models.interaction import Interaction


class HistoryService:

    @staticmethod
    def get_history(db: Session, hcp_id: int):

        return (
            db.query(Interaction)
            .filter(
                Interaction.hcp_id == hcp_id
            )
            .all()
        )