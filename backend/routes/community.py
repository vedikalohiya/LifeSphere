from fastapi import APIRouter, HTTPException
from models import CommunityPost
from database import get_collection
from datetime import datetime

router = APIRouter()

# Toxicity detection keywords (simplified)
TOXIC_KEYWORDS = [
    "hate", "kill", "die", "stupid", "idiot", "dumb",
    "attack", "harm", "hurt", "violent", "threat"
]

def detect_toxicity(text: str) -> bool:
    """Simple toxicity detection"""
    text_lower = text.lower()
    return any(keyword in text_lower for keyword in TOXIC_KEYWORDS)

@router.post("/post")
async def create_post(post: CommunityPost):
    """Create a community post"""
    community_collection = get_collection("community")
    
    # Toxicity check
    if detect_toxicity(post.content):
        raise HTTPException(
            status_code=400,
            detail="AI detected potentially harmful language. Please rephrase positively."
        )
    
    post_dict = post.model_dump()
    post_dict["created_at"] = datetime.utcnow()
    
    result = await community_collection.insert_one(post_dict)
    
    return {
        "message": "Post created successfully",
        "id": str(result.inserted_id)
    }

@router.get("/posts/{room}")
async def get_posts(room: str, limit: int = 50):
    """Get posts from a specific room"""
    community_collection = get_collection("community")
    
    cursor = community_collection.find({
        "room": room,
        "flagged": False
    }).sort("created_at", -1).limit(limit)
    
    posts = await cursor.to_list(length=limit)
    
    for post in posts:
        post["_id"] = str(post["_id"])
    
    return {"posts": posts}

@router.post("/upvote/{post_id}")
async def upvote_post(post_id: str):
    """Upvote a post"""
    community_collection = get_collection("community")
    
    from bson import ObjectId
    
    result = await community_collection.update_one(
        {"_id": ObjectId(post_id)},
        {"$inc": {"upvotes": 1}}
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Post not found")
    
    return {"message": "Post upvoted"}

@router.post("/flag/{post_id}")
async def flag_post(post_id: str):
    """Flag a post for moderation"""
    community_collection = get_collection("community")
    
    from bson import ObjectId
    
    result = await community_collection.update_one(
        {"_id": ObjectId(post_id)},
        {"$set": {"flagged": True}}
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Post not found")
    
    return {"message": "Post flagged for review"}

@router.get("/stats")
async def get_community_stats():
    """Get community statistics"""
    community_collection = get_collection("community")
    
    total_posts = await community_collection.count_documents({})
    positive_posts = await community_collection.count_documents({"upvotes": {"$gte": 5}})
    
    return {
        "total_posts": total_posts,
        "positive_posts": positive_posts,
        "positive_rate": (positive_posts / total_posts * 100) if total_posts > 0 else 0
    }
