"""Only the minimum identity fields determine structural acceptance."""
from pydantic import BaseModel, ConfigDict, Field


class FilingIdentity(BaseModel):
    model_config = ConfigDict(extra="ignore", strict=True)
    id: str = Field(min_length=1)
    form: str = Field(min_length=1)
