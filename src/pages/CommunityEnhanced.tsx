import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  MessageSquare, 
  ThumbsUp, 
  Share2, 
  Search,
  Filter,
  Send,
  X,
  TrendingUp,
  Users,
  BookMarked
} from "lucide-react";
import { useFirebaseAuth } from "@/hooks/use-firebase-auth";
import { useToast } from "@/hooks/use-toast";
import { 
  collection, 
  addDoc, 
  query, 
  orderBy, 
  onSnapshot,
  updateDoc,
  doc,
  arrayUnion,
  arrayRemove,
  Timestamp
} from "firebase/firestore";
import { db } from "@/lib/firebase";

interface Comment {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  content: string;
  timestamp: any;
}

interface Post {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  userRole: string;
  content: string;
  likes: string[];
  comments: Comment[];
  shares: number;
  timestamp: any;
  category?: string;
}

const CommunityEnhanced = () => {
  const { user } = useFirebaseAuth();
  const { toast } = useToast();
  const [posts, setPosts] = useState<Post[]>([]);
  const [newPost, setNewPost] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  const [activeCommentPost, setActiveCommentPost] = useState<string | null>(null);
  const [commentText, setCommentText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = ["All", "Electrician", "Plumber", "Welder", "Carpenter", "General"];

  // Real-time posts listener
  useEffect(() => {
    const q = query(collection(db, "community_posts"), orderBy("timestamp", "desc"));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const postsData: Post[] = [];
      snapshot.forEach((doc) => {
        postsData.push({ id: doc.id, ...doc.data() } as Post);
      });
      setPosts(postsData);
    }, (error) => {
      console.error("Error fetching posts:", error);
    });

    return () => unsubscribe();
  }, []);

  const handlePostSubmit = async () => {
    if (!newPost.trim()) {
      toast({
        title: "Error",
        description: "Please write something before posting",
        variant: "destructive",
      });
      return;
    }

    if (!user) {
      toast({
        title: "Error",
        description: "You must be logged in to post",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, "community_posts"), {
        userId: user.uid,
        userName: user.email?.split('@')[0] || "Anonymous",
        userAvatar: user.photoURL || "",
        userRole: "Community Member",
        content: newPost,
        likes: [],
        comments: [],
        shares: 0,
        timestamp: Timestamp.now(),
        category: filterCategory !== "all" ? filterCategory : "General"
      });

      setNewPost("");
      toast({
        title: "Success",
        description: "Your post has been shared!",
      });
    } catch (error: any) {
      console.error("Error creating post:", error);
      toast({
        title: "Error",
        description: "Failed to create post. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLike = async (postId: string, currentLikes: string[]) => {
    if (!user) return;

    const postRef = doc(db, "community_posts", postId);
    const isLiked = currentLikes.includes(user.uid);

    try {
      await updateDoc(postRef, {
        likes: isLiked ? arrayRemove(user.uid) : arrayUnion(user.uid)
      });
    } catch (error) {
      console.error("Error updating like:", error);
    }
  };

  const handleComment = async (postId: string) => {
    if (!commentText.trim() || !user) return;

    const postRef = doc(db, "community_posts", postId);
    const newComment: Comment = {
      id: Date.now().toString(),
      userId: user.uid,
      userName: user.email?.split('@')[0] || "Anonymous",
      userAvatar: user.photoURL || "",
      content: commentText,
      timestamp: Timestamp.now()
    };

    try {
      await updateDoc(postRef, {
        comments: arrayUnion(newComment)
      });

      setCommentText("");
      setActiveCommentPost(null);
      toast({
        title: "Success",
        description: "Comment added!",
      });
    } catch (error) {
      console.error("Error adding comment:", error);
      toast({
        title: "Error",
        description: "Failed to add comment",
        variant: "destructive",
      });
    }
  };

  const handleShare = async (postId: string) => {
    const postRef = doc(db, "community_posts", postId);
    
    try {
      await updateDoc(postRef, {
        shares: (posts.find(p => p.id === postId)?.shares || 0) + 1
      });

      if (navigator.share) {
        await navigator.share({
          title: "SkillConnect Community Post",
          text: "Check out this post from SkillConnect community!",
          url: window.location.href,
        });
      } else {
        navigator.clipboard.writeText(window.location.href);
        toast({
          title: "Link Copied",
          description: "Post link copied to clipboard!",
        });
      }
    } catch (error) {
      console.error("Error sharing:", error);
    }
  };

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.userName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === "all" || 
                           post.category?.toLowerCase() === filterCategory.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  const getTimeAgo = (timestamp: any) => {
    if (!timestamp) return "Just now";
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    
    if (seconds < 60) return "Just now";
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  return (
    <div className="min-h-screen pt-20 pb-24 md:pb-8 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-3xl sm:text-4xl font-bold gradient-text mb-2">Community</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Connect with fellow workers and share your journey</p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-3 gap-3 sm:gap-4 mb-6"
        >
          <Card className="glass-panel p-3 sm:p-4 text-center">
            <Users className="h-6 w-6 sm:h-8 sm:w-8 text-primary mx-auto mb-1 sm:mb-2" />
            <p className="text-lg sm:text-2xl font-bold gradient-text">{posts.length}</p>
            <p className="text-xs sm:text-sm text-muted-foreground">Posts</p>
          </Card>
          <Card className="glass-panel p-3 sm:p-4 text-center">
            <TrendingUp className="h-6 w-6 sm:h-8 sm:w-8 text-accent mx-auto mb-1 sm:mb-2" />
            <p className="text-lg sm:text-2xl font-bold gradient-text">
              {posts.reduce((sum, post) => sum + post.likes.length, 0)}
            </p>
            <p className="text-xs sm:text-sm text-muted-foreground">Likes</p>
          </Card>
          <Card className="glass-panel p-3 sm:p-4 text-center">
            <MessageSquare className="h-6 w-6 sm:h-8 sm:w-8 text-green-500 mx-auto mb-1 sm:mb-2" />
            <p className="text-lg sm:text-2xl font-bold gradient-text">
              {posts.reduce((sum, post) => sum + post.comments.length, 0)}
            </p>
            <p className="text-xs sm:text-sm text-muted-foreground">Comments</p>
          </Card>
        </motion.div>

        {/* Create Post */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="glass-panel neon-glow-hover mb-6">
            <CardContent className="p-4 sm:p-6">
              <Textarea
                placeholder="Share your thoughts, ask questions, or share your success stories..."
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                className="glass-panel border-primary/30 neon-glow-hover min-h-[100px] text-sm sm:text-base mb-4"
              />
              <div className="flex justify-between items-center">
                <p className="text-xs sm:text-sm text-muted-foreground">
                  {newPost.length}/500 characters
                </p>
                <Button
                  onClick={handlePostSubmit}
                  disabled={!newPost.trim() || isSubmitting}
                  className="bg-gradient-to-r from-primary to-accent neon-glow-hover"
                >
                  {isSubmitting ? "Posting..." : "Post"}
                  <Send className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-6 space-y-3"
        >
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search posts or users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="glass-panel border-primary/30 neon-glow-hover pl-10 h-11 sm:h-12"
              />
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setShowFilters(!showFilters)}
              className="glass-panel border-primary/30 neon-glow-hover flex-shrink-0 h-11 w-11 sm:h-12 sm:w-12"
            >
              {showFilters ? <X className="h-5 w-5" /> : <Filter className="h-5 w-5" />}
            </Button>
          </div>

          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="flex flex-wrap gap-2"
              >
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={filterCategory === category.toLowerCase() ? "default" : "outline"}
                    size="sm"
                    onClick={() => setFilterCategory(category.toLowerCase())}
                    className={filterCategory === category.toLowerCase() 
                      ? "bg-gradient-to-r from-primary to-accent" 
                      : "glass-panel"}
                  >
                    {category}
                  </Button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Posts */}
        <div className="space-y-4 sm:space-y-6">
          {filteredPosts.length > 0 ? (
            filteredPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="glass-panel neon-glow-hover overflow-hidden">
                  <CardHeader className="p-4 sm:p-6">
                    <div className="flex items-start gap-3">
                      <Avatar className="h-10 w-10 sm:h-12 sm:w-12">
                        <AvatarImage src={post.userAvatar} />
                        <AvatarFallback className="bg-primary text-primary-foreground">
                          {post.userName.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <h3 className="font-semibold text-sm sm:text-base truncate">{post.userName}</h3>
                            <p className="text-xs text-muted-foreground">{post.userRole}</p>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {post.category || "General"}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="p-4 sm:p-6 pt-0 space-y-4">
                    <p className="text-sm sm:text-base whitespace-pre-wrap">{post.content}</p>

                    <Separator />

                    {/* Actions */}
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex gap-4 sm:gap-6">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleLike(post.id, post.likes)}
                          className={`gap-2 ${post.likes.includes(user?.uid || '') ? 'text-primary' : ''}`}
                        >
                          <ThumbsUp className={`h-4 w-4 ${post.likes.includes(user?.uid || '') ? 'fill-current' : ''}`} />
                          <span className="text-xs sm:text-sm">{post.likes.length}</span>
                        </Button>

                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setActiveCommentPost(activeCommentPost === post.id ? null : post.id)}
                          className="gap-2"
                        >
                          <MessageSquare className="h-4 w-4" />
                          <span className="text-xs sm:text-sm">{post.comments.length}</span>
                        </Button>

                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleShare(post.id)}
                          className="gap-2"
                        >
                          <Share2 className="h-4 w-4" />
                          <span className="text-xs sm:text-sm">{post.shares}</span>
                        </Button>
                      </div>

                      <span className="text-xs text-muted-foreground">
                        {getTimeAgo(post.timestamp)}
                      </span>
                    </div>

                    {/* Comments Section */}
                    {activeCommentPost === post.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="space-y-3 pt-3 border-t"
                      >
                        {/* Comment Input */}
                        <div className="flex gap-2">
                          <Input
                            placeholder="Write a comment..."
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                            onKeyPress={(e) => e.key === "Enter" && handleComment(post.id)}
                            className="glass-panel border-primary/30 text-sm"
                          />
                          <Button
                            size="sm"
                            onClick={() => handleComment(post.id)}
                            disabled={!commentText.trim()}
                            className="bg-gradient-to-r from-primary to-accent"
                          >
                            <Send className="h-4 w-4" />
                          </Button>
                        </div>

                        {/* Comments List */}
                        <div className="space-y-3 max-h-60 overflow-y-auto">
                          {post.comments.map((comment) => (
                            <div key={comment.id} className="flex gap-2 glass-panel p-3 rounded-lg">
                              <Avatar className="h-8 w-8 flex-shrink-0">
                                <AvatarImage src={comment.userAvatar} />
                                <AvatarFallback className="bg-secondary text-xs">
                                  {comment.userName.charAt(0).toUpperCase()}
                                </AvatarFallback>
                              </Avatar>
                              <div className="flex-1 min-w-0">
                                <p className="font-semibold text-xs sm:text-sm">{comment.userName}</p>
                                <p className="text-xs sm:text-sm text-muted-foreground mt-1">{comment.content}</p>
                                <p className="text-xs text-muted-foreground mt-1">
                                  {getTimeAgo(comment.timestamp)}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <Card className="glass-panel p-8 max-w-md mx-auto">
                <MessageSquare className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">No posts found</h3>
                <p className="text-muted-foreground mb-4">
                  {searchQuery ? "Try adjusting your search" : "Be the first to post!"}
                </p>
              </Card>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CommunityEnhanced;
