import React, { useState, useEffect } from 'react';
import { Heart, MessageCircle, Plus, Search, User, X, Home, Moon, Sun } from 'lucide-react';
import './App.css';

const INITIAL_POSTS = [
  {
    id: 1,
    author: "김다솜",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    time: "2시간 전",
    content: "WIV 빌더톤 1일차! 드디어 우리 팀의 리액트 프로젝트가 구체화되었습니다. 처음에는 아이디어 단계에서 헤맸지만, 팀원들과의 열띤 토론 끝에 멋진 기획이 나왔어요. 내일부터는 본격적인 코딩에 들어갑니다! 🚀",
    tags: ["#프로젝트진행", "#오늘의배움"],
    likes: 24,
    comments: 5,
    liked: false
  },
  {
    id: 2,
    author: "이서현",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
    time: "4시간 전",
    content: "프론트엔드 최적화가 생각보다 어렵네요... CSS 애니메이션이 부드럽지 않아서 고민입니다. 혹시 React에서 리렌더링 줄이는 꿀팁이나 이미지 로딩 최적화 방법 아시는 분 계신가요? 💬",
    tags: ["#고민상담", "#자유"],
    likes: 12,
    comments: 8,
    liked: true
  },
  {
    id: 3,
    author: "박민아",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop",
    time: "6시간 전",
    content: "오늘의 배움: Supabase와의 연동이 생각보다 빠르고 강력하네요! 백엔드 없이도 실시간 기능을 구현할 수 있어서 빌더톤처럼 짧은 기간 프로젝트에 딱인 것 같아요. 다들 한번 써보세요! 💪",
    tags: ["#오늘의배움", "#프로젝트진행"],
    likes: 38,
    comments: 12,
    liked: false
  },
  {
    id: 4,
    author: "최지우",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop",
    time: "10시간 전",
    content: "첫 데모 영상 찍어봤습니다! 반응형 레이아웃 잡는 게 생각보다 오래 걸렸지만, 모바일에서 깔끔하게 돌아가는 걸 보니 너무 뿌듯하네요. 내일 멘토링 세션이 기대됩니다. 📹",
    tags: ["#프로젝트진행"],
    likes: 45,
    comments: 15,
    liked: true
  },
  {
    id: 5,
    author: "정혜인",
    avatar: "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=150&h=150&fit=crop",
    time: "12시간 전",
    content: "빌더톤 덕분에 정말 오랜만에 밤새워 코드 짜보네요! 이 열기 계속 이어갔으면 좋겠습니다. 다들 너무 진심이라서 저도 더 자극받게 되네요. 끝까지 다같이 완주해요! 🔥",
    tags: ["#자유", "#오늘의배움"],
    likes: 29,
    comments: 4,
    liked: false
  }
];

const CATEGORIES = ['전체', '#오늘의배움', '#프로젝트진행', '#고민상담', '#자유'];
const WRITE_CATEGORIES = ['#오늘의배움', '#프로젝트진행', '#고민상담', '#자유'];

const Navbar = ({ onOpenWriter, darkMode, onToggleTheme }) => (
  <nav className="navbar">
    <div className="navbar-content">
      <div className="logo">VibeFeed</div>
      <div className="nav-actions">
        <button className="theme-toggle" onClick={onToggleTheme}>
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <button className="btn-post" onClick={onOpenWriter}>
          <Plus size={20} strokeWidth={2.5} />
        </button>
      </div>
    </div>
  </nav>
);

const CategoryFilter = ({ current, onSelect }) => (
  <div className="category-filter-wrapper">
    <div className="category-filter">
      {CATEGORIES.map(cat => (
        <button 
          key={cat} 
          className={`category-tab ${current === cat ? 'active' : ''}`}
          onClick={() => onSelect(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  </div>
);

const PostCard = ({ post, onToggleLike }) => {
  const [animating, setAnimating] = useState(false);

  const handleLike = () => {
    setAnimating(true);
    onToggleLike(post.id);
    setTimeout(() => setAnimating(false), 300);
  };

  return (
    <article className="post-card">
      <header className="post-header">
        <img src={post.avatar} alt={post.author} className="avatar" />
        <div className="author-info">
          <span className="author-name">{post.author}</span>
          <span className="post-time">{post.time}</span>
        </div>
      </header>
      
      <div className="post-body">
        {post.content}
      </div>

      <div className="post-tags">
        {post.tags.map((tag, idx) => (
          <span key={idx} className="tag">{tag}</span>
        ))}
      </div>

      <footer className="post-actions">
        <button 
          className={`action-btn ${post.liked ? 'active' : ''} ${animating ? 'animate-pop' : ''}`}
          onClick={handleLike}
        >
          <Heart 
            size={20} 
            fill={post.liked ? "#FF0000" : "none"} 
            stroke={post.liked ? "#FF0000" : "currentColor"} 
          />
          <span>{post.likes}</span>
        </button>
        <button className="action-btn">
          <MessageCircle size={20} />
          <span>{post.comments}</span>
        </button>
      </footer>
    </article>
  );
};

const WritingModal = ({ isOpen, onClose, onPost }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('#자유');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    
    const newPost = {
      id: Date.now(),
      author: "나 (빌더)",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop",
      time: "방금 전",
      content: content,
      tags: [category],
      likes: 0,
      comments: 0,
      liked: false
    };

    onPost(newPost);
    setContent('');
    setTitle('');
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="writing-modal" onClick={e => e.stopPropagation()}>
        <header className="modal-header">
          <h2>새 게시글 작성</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </header>

        <form className="writing-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>제목 (선택)</label>
            <input 
              type="text" 
              className="input-field" 
              placeholder="제목을 입력하세요"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>본문</label>
            <textarea 
              className="input-field textarea-field" 
              placeholder="빌더들과 나누고 싶은 이야기를 적어보세요 (최대 300자)"
              maxLength={300}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />
            <div className="char-count">{content.length} / 300</div>
          </div>

          <div className="form-group">
            <label>카테고리</label>
            <div className="category-selection">
              {WRITE_CATEGORIES.map(cat => (
                <label key={cat} className="radio-label">
                  <input 
                    type="radio" 
                    name="category" 
                    value={cat} 
                    checked={category === cat}
                    onChange={() => setCategory(cat)}
                  />
                  <div className="radio-chip">{cat}</div>
                </label>
              ))}
            </div>
          </div>

          <button type="submit" className="submit-btn">게시하기</button>
        </form>
      </div>
    </div>
  );
};

const BottomNavbar = ({ currentTab, onTabChange, onOpenWriter }) => (
  <nav className="bottom-nav">
    <div className="bottom-nav-content">
      <button 
        className={`nav-item ${currentTab === 'home' ? 'active' : ''}`}
        onClick={() => onTabChange('home')}
      >
        <Home size={24} />
        <span>홈</span>
      </button>
      
      <button className="nav-item" onClick={onOpenWriter}>
        <div className="nav-item-icon nav-item-plus">
          <Plus size={24} strokeWidth={3} />
        </div>
        <span>글쓰기</span>
      </button>

      <button 
        className={`nav-item ${currentTab === 'profile' ? 'active' : ''}`}
        onClick={() => onTabChange('profile')}
      >
        <User size={24} />
        <span>프로필</span>
      </button>
    </div>
  </nav>
);

const ProfilePage = ({ posts, onToggleLike }) => {
  const myPosts = posts.filter(p => p.author === "나 (빌더)");
  const totalLikes = myPosts.reduce((acc, p) => acc + p.likes, 0);

  return (
    <div className="profile-page">
      <header className="profile-header">
        <img 
          src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop" 
          alt="Profile" 
          className="profile-img-large" 
        />
        <div className="profile-info">
          <h1 className="profile-name">빌더 김한결</h1>
          <p className="profile-bio">멋진 서비스를 만드는 프론트엔드 빌더입니다. 💻✨</p>
          
          <div className="profile-stats">
            <div className="stat-item">
              <span className="stat-value">{myPosts.length}</span>
              <span className="stat-label">게시글</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{totalLikes}</span>
              <span className="stat-label">좋아요</span>
            </div>
          </div>
        </div>
      </header>

      <h3 className="profile-posts-title">내가 쓴 게시글</h3>
      <div className="feed-container">
        {myPosts.length > 0 ? (
          myPosts.map(post => <PostCard key={post.id} post={post} onToggleLike={onToggleLike} />)
        ) : (
          <div style={{ textAlign: 'center', padding: '40px 0', color: '#636E72' }}>
            작성한 게시글이 없습니다.
          </div>
        )}
      </div>
    </div>
  );
};

function App() {
  const [posts, setPosts] = useState(() => {
    const saved = localStorage.getItem('vibe_posts');
    return saved ? JSON.parse(saved) : INITIAL_POSTS;
  });
  const [selectedCategory, setSelectedCategory] = useState('전체');
  const [currentTab, setCurrentTab] = useState('home');
  const [isWriting, setIsWriting] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved === 'true';
  });

  useEffect(() => {
    localStorage.setItem('vibe_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  const toggleTheme = () => setDarkMode(!darkMode);

  const handlePost = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  const handleToggleLike = (postId) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const newLiked = !p.liked;
        const newCount = newLiked ? p.likes + 1 : p.likes - 1;
        return { ...p, liked: newLiked, likes: newCount };
      }
      return p;
    }));
  };

  const filteredPosts = selectedCategory === '전체' 
    ? posts 
    : posts.filter(post => post.tags.includes(selectedCategory));

  return (
    <div className="app-layout">
      <Navbar 
        onOpenWriter={() => setIsWriting(true)} 
        darkMode={darkMode}
        onToggleTheme={toggleTheme}
      />
      
      <main className="container">
        {currentTab === 'home' ? (
          <>
            <CategoryFilter 
              current={selectedCategory} 
              onSelect={setSelectedCategory} 
            />
            <div className="feed-container">
              {filteredPosts.map(post => (
                <PostCard key={post.id} post={post} onToggleLike={handleToggleLike} />
              ))}
            </div>
          </>
        ) : (
          <ProfilePage posts={posts} onToggleLike={handleToggleLike} />
        )}
      </main>

      <BottomNavbar 
        currentTab={currentTab} 
        onTabChange={setCurrentTab} 
        onOpenWriter={() => setIsWriting(true)}
      />

      <WritingModal 
        isOpen={isWriting} 
        onClose={() => setIsWriting(false)}
        onPost={handlePost}
      />
    </div>
  );
}

export default App;

