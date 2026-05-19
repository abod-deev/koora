import React, { useState } from 'react';
import { User, Comment } from './CommentsSection';
import { ThumbsUp, Reply, Flag, CornerDownLeft, Send } from 'lucide-react';

interface CommentItemProps {
  key?: React.Key;
  comment: Comment;
  currentUser: User;
  onReply: (content: string) => void;
  onLike: (id: string) => void;
  onReplyLike: (id: string) => void;
  onReport: (id: string) => void;
  onReplyReport: (id: string) => void;
}

export function CommentItem({ 
  comment, 
  currentUser, 
  onReply, 
  onLike, 
  onReplyLike, 
  onReport,
  onReplyReport
}: CommentItemProps) {
  const [isReplying, setIsReplying] = useState(false);
  const [replyContent, setReplyContent] = useState('');

  const formatDate = (dateString: string) => {
    const defaultDateString = new Date(dateString).toLocaleDateString('ar-EG', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric'
    });
    
    const diff = Date.now() - new Date(dateString).getTime();
    if (diff < 60000) return 'منذ لحظات';
    if (diff < 3600000) return `منذ ${Math.floor(diff / 60000)} دقيقة`;
    if (diff < 86400000) return `منذ ${Math.floor(diff / 3600000)} ساعة`;
    return defaultDateString;
  };

  const submitReply = () => {
    if (replyContent.trim().length === 0) return;
    onReply(replyContent);
    setReplyContent('');
    setIsReplying(false);
  };

  if (comment.isReported) {
    return (
      <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-4 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900/50">
        تم إخفاء هذا التعليق بناءً على بلاغات المستخدمين.
      </div>
    );
  }

  return (
    <div className="flex gap-4">
      {/* Avatar */}
      <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-slate-100">
        <img src={comment.user.avatar} alt={comment.user.name} className="h-full w-full object-cover" />
      </div>

      {/* Content Area */}
      <div className="flex-1 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-900 dark:text-slate-100">{comment.user.name}</span>
            <span className="text-xs text-slate-500">{formatDate(comment.createdAt)}</span>
          </div>
          {comment.user.id !== currentUser.id && (
            <button 
              onClick={() => onReport(comment.id)}
              className="text-slate-400 hover:text-red-500 transition-colors"
              title="إبلاغ عن محتوى مزعج (Spam)"
            >
              <Flag className="h-4 w-4" />
            </button>
          )}
        </div>

        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {comment.content}
        </p>

        {/* Actions */}
        <div className="flex items-center gap-4 text-sm font-medium pt-1">
          <button 
            onClick={() => onLike(comment.id)}
            className={`flex items-center gap-1.5 transition-colors ${comment.isLikedByMe ? 'text-primary' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'}`}
          >
            <ThumbsUp className={`h-4 w-4 ${comment.isLikedByMe ? 'fill-current' : ''}`} />
            <span>{comment.likes > 0 ? comment.likes : 'إعجاب'}</span>
          </button>
          
          <button 
            onClick={() => setIsReplying(!isReplying)}
            className="flex items-center gap-1.5 text-slate-500 hover:text-slate-800 transition-colors dark:hover:text-slate-200"
          >
            <Reply className="h-4 w-4" />
            <span>رد</span>
          </button>
        </div>

        {/* Reply Input */}
        {isReplying && (
          <div className="mt-3 flex gap-3 animate-in fade-in slide-in-from-top-2">
             <div className="h-8 w-8 shrink-0 overflow-hidden rounded-full bg-slate-100">
                <img src={currentUser.avatar} alt="You" className="h-full w-full object-cover" />
             </div>
             <div className="flex-1 flex items-center gap-2">
                <input 
                  type="text"
                  value={replyContent}
                  onChange={(e) => setReplyContent(e.target.value)}
                  placeholder="اكتب ردك..."
                  autoFocus
                  className="flex-1 w-full rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm outline-none transition-colors focus:border-primary focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:focus:bg-slate-950"
                  onKeyDown={e => e.key === 'Enter' && submitReply()}
                />
                <button 
                  onClick={submitReply}
                  disabled={replyContent.trim().length === 0}
                  className="p-2 rounded-full bg-primary text-white disabled:opacity-50 transition-colors hover:bg-primary-dark"
                >
                  <Send className="h-4 w-4" />
                </button>
             </div>
          </div>
        )}

        {/* Nested Replies */}
        {comment.replies && comment.replies.length > 0 && (
          <div className="mt-4 space-y-4 rounded-xl bg-slate-50/50 p-4 dark:bg-slate-800/20 border-r-2 border-r-slate-100 dark:border-r-slate-800 w-full relative">
            {comment.replies.map(reply => (
               reply.isReported ? (
                <div key={reply.id} className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-3 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900/50">
                  تم إخفاء هذا الرد.
                </div>
               ) : (
                <div key={reply.id} className="flex gap-3 text-sm">
                  <div className="h-8 w-8 shrink-0 overflow-hidden rounded-full bg-slate-100">
                    <img src={reply.user.avatar} alt={reply.user.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 dark:text-slate-100">{reply.user.name}</span>
                        <span className="text-xs text-slate-500">{formatDate(reply.createdAt)}</span>
                      </div>
                      {reply.user.id !== currentUser.id && (
                        <button onClick={() => onReplyReport(reply.id)} className="text-slate-400 hover:text-red-500 transition-colors">
                          <Flag className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                    <p className="text-slate-700 dark:text-slate-300">
                      {reply.content}
                    </p>
                    <div className="pt-1">
                      <button 
                         onClick={() => onReplyLike(reply.id)}
                         className={`flex items-center gap-1.5 text-xs transition-colors ${reply.isLikedByMe ? 'text-primary' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'}`}
                      >
                         <ThumbsUp className={`h-3 w-3 ${reply.isLikedByMe ? 'fill-current' : ''}`} />
                         <span>{reply.likes > 0 ? reply.likes : 'إعجاب'}</span>
                      </button>
                    </div>
                  </div>
                </div>
               )
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
