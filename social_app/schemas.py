from pydantic import BaseModel
from typing import List


# Comments
class CommentBase(BaseModel):
    content: str

class CommentCreate(CommentBase):
    pass

class Comment(CommentBase):
    id: int
    post_id: int

    class Config:
        orm_mode = True


# Posts
class PostBase(BaseModel):
    title: str
    content: str

class PostCreate(PostBase):
    image_url: str | None = None

class Post(PostBase):
    id: int
    image_url: str | None = None
    comments: List[Comment] = []

    class Config:
        from_attributes = True
