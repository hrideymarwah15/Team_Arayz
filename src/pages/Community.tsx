import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MessageSquare, ThumbsUp, Share2, Users, TrendingUp } from "lucide-react";

const mockPosts = [
  {
    id: 1,
    author: "Rajesh Kumar",
    avatar: "",
    role: "Electrician",
    content: "Just completed my first commercial project! Thanks to the community for all the support and guidance.",
    likes: 24,
    comments: 8,
    time: "2 hours ago"
  },
  {
    id: 2,
    author: "Priya Singh",
    avatar: "",
    role: "Plumber",
    content: "Looking for advice on transitioning to industrial plumbing. Any experienced professionals here?",
    likes: 15,
    comments: 12,
    time: "5 hours ago"
  },
  {
    id: 3,
    author: "Mohammed Ali",
    avatar: "",
    role: "Welder",
    content: "Sharing my journey from apprentice to master welder. Happy to answer questions!",
    likes: 45,
    comments: 23,
    time: "1 day ago"
  }
];

const Community = () => {
  const [newPost, setNewPost] = useState("");

  const handlePostSubmit = () => {
    if (newPost.trim()) {
      console.log("New post:", newPost);
      setNewPost("");
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-32 md:pb-8 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold gradient-text mb-2">Community</h1>
          <p className="text-muted-foreground">Connect, share, and grow together</p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-3 gap-4 mb-8"
        >
          <div className="glass-panel p-4 rounded-2xl text-center">
            <Users className="h-6 w-6 mx-auto mb-2 text-primary" />
            <div className="text-2xl font-bold gradient-text">2.5K+</div>
            <div className="text-sm text-muted-foreground">Members</div>
          </div>
          <div className="glass-panel p-4 rounded-2xl text-center">
            <MessageSquare className="h-6 w-6 mx-auto mb-2 text-accent" />
            <div className="text-2xl font-bold gradient-text">850+</div>
            <div className="text-sm text-muted-foreground">Discussions</div>
          </div>
          <div className="glass-panel p-4 rounded-2xl text-center">
            <TrendingUp className="h-6 w-6 mx-auto mb-2 text-primary" />
            <div className="text-2xl font-bold gradient-text">95%</div>
            <div className="text-sm text-muted-foreground">Active</div>
          </div>
        </motion.div>

        {/* Create Post */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-panel p-6 rounded-3xl mb-8"
        >
          <h3 className="text-lg font-semibold mb-4">Share with Community</h3>
          <Textarea
            placeholder="What's on your mind?"
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            className="glass-panel border-primary/30 min-h-[100px] mb-4"
          />
          <Button
            onClick={handlePostSubmit}
            className="w-full bg-gradient-to-r from-primary to-accent neon-glow-hover"
          >
            Post
          </Button>
        </motion.div>

        {/* Posts Feed */}
        <div className="space-y-6">
          {mockPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              <Card className="glass-panel border-primary/20 p-6">
                <div className="flex gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={post.avatar} />
                    <AvatarFallback className="bg-gradient-to-br from-primary to-accent">
                      {post.author.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold">{post.author}</h4>
                        <p className="text-sm text-muted-foreground">{post.role} • {post.time}</p>
                      </div>
                    </div>
                    <p className="mb-4">{post.content}</p>
                    <div className="flex gap-6 text-sm text-muted-foreground">
                      <button className="flex items-center gap-2 hover:text-primary transition-colors">
                        <ThumbsUp className="h-4 w-4" />
                        {post.likes}
                      </button>
                      <button className="flex items-center gap-2 hover:text-primary transition-colors">
                        <MessageSquare className="h-4 w-4" />
                        {post.comments}
                      </button>
                      <button className="flex items-center gap-2 hover:text-primary transition-colors">
                        <Share2 className="h-4 w-4" />
                        Share
                      </button>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Community;
