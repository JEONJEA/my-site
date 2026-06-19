import { useState, useEffect } from 'react';
import './App.css';

interface GuestbookMessage {
  id: string;
  author: string;
  message: string;
  date: string;
}

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [messages, setMessages] = useState<GuestbookMessage[]>([]);
  const [author, setAuthor] = useState('');
  const [messageText, setMessageText] = useState('');

  // 초기 메시지 로드 및 로컬 스토리지 초기화
  useEffect(() => {
    const savedMessages = localStorage.getItem('guestbook_messages');
    if (savedMessages) {
      setMessages(JSON.parse(savedMessages));
    } else {
      const defaultMessages: GuestbookMessage[] = [
        {
          id: '1',
          author: '홍길동',
          message: '포트폴리오 디자인이 정말 멋지네요! 미래지향적인 분위기가 인상적입니다. 👍',
          date: '2026-06-19 14:30',
        },
        {
          id: '2',
          author: '김철수',
          message: 'React와 Docker, MySQL을 활용한 풀스택 프로젝트들이 인상 깊습니다. 협업해보고 싶네요.',
          date: '2026-06-19 15:10',
        },
      ];
      setMessages(defaultMessages);
      localStorage.setItem('guestbook_messages', JSON.stringify(defaultMessages));
    }
  }, []);

  // 스크롤 시 활성화된 섹션 감지
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'projects', 'guestbook'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 방명록 등록
  const handleSubmitMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !messageText.trim()) return;

    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newMessage: GuestbookMessage = {
      id: Date.now().toString(),
      author: author.trim(),
      message: messageText.trim(),
      date: formattedDate,
    };

    const updatedMessages = [newMessage, ...messages];
    setMessages(updatedMessages);
    localStorage.setItem('guestbook_messages', JSON.stringify(updatedMessages));

    setAuthor('');
    setMessageText('');
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* 배경 글로우 효과 */}
      <div className="bg-glows">
        <div className="glow-1"></div>
        <div className="glow-2"></div>
        <div className="glow-3"></div>
      </div>

      {/* 헤더 & 네비게이션 */}
      <header>
        <div className="nav-container">
          <a href="#hero" className="logo" onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }}>
            JEASEO.DEV
          </a>
          <nav>
            <ul className="nav-links">
              <li>
                <a
                  href="#about"
                  className={activeSection === 'about' ? 'active' : ''}
                  onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}
                >
                  소개
                </a>
              </li>
              <li>
                <a
                  href="#skills"
                  className={activeSection === 'skills' ? 'active' : ''}
                  onClick={(e) => { e.preventDefault(); scrollToSection('skills'); }}
                >
                  기술 스택
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className={activeSection === 'projects' ? 'active' : ''}
                  onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }}
                >
                  프로젝트
                </a>
              </li>
              <li>
                <a
                  href="#guestbook"
                  className={activeSection === 'guestbook' ? 'active' : ''}
                  onClick={(e) => { e.preventDefault(); scrollToSection('guestbook'); }}
                >
                  방명록
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      {/* 메인 콘텐츠 영역 */}
      <main className="main-content">
        
        {/* 히어로 섹션 */}
        <section id="hero" className="hero-section animate-fade-in-up">
          <div className="hero-content">
            <span className="hero-subtitle">WELCOME TO MY DIGITAL SPACE</span>
            <h1 className="hero-title">
              안녕하세요, <br />
              <span className="text-gradient">Jeon</span>입니다.
            </h1>
            <p className="hero-desc">
              문제를 창의적으로 해결하고 효율적인 아키텍처를 지향하는 소프트웨어 엔지니어입니다.
              사용자 경험을 극대화하는 프론트엔드와 안정적인 백엔드 시스템 구축을 즐겨 다룹니다.
            </p>
            <div className="hero-cta">
              <button 
                className="btn btn-primary" 
                onClick={() => scrollToSection('projects')}
                id="btn-view-projects"
              >
                프로젝트 보기
              </button>
              <button 
                className="btn btn-secondary" 
                onClick={() => scrollToSection('guestbook')}
                id="btn-view-guestbook"
              >
                방명록 남기기
              </button>
            </div>
          </div>
          <div className="hero-image-container">
            <div className="avatar-wrapper">
              <img src="/avatar.jpg" alt="Developer Avatar" className="avatar-image" />
            </div>
          </div>
        </section>

        {/* 소개 섹션 */}
        <section id="about">
          <h2 className="section-title">소개</h2>
          <div className="about-grid">
            <div className="about-text">
              <p>
                개발을 할 때 코드가 가독성 있고, 확장 가능하며, 안전한 설계를 갖추는 것을 가치 있게 여깁니다. 
                단순히 기능을 만드는 것을 넘어 비즈니스 가치를 극대화하고 개발 생산성을 높이는 방안을 늘 고민합니다.
              </p>
              <p>
                최근에는 Docker를 활용한 개발 환경 컨테이너화와 지속 가능한 배포 프로세스에 많은 흥미를 느끼고 있습니다. 
                특히 로컬 환경과의 충돌을 피하기 위해 MySQL과 같은 서비스를 전면 컨테이너화하여 일관된 샌드박스 개발 환경을 구축한 경험이 있습니다.
              </p>
              <p>
                새로운 기술을 빠르게 습득하여 프로젝트에 자연스럽게 융합하는 것이 저의 강점입니다.
              </p>
            </div>
            <div className="stats-grid">
              <div className="glass-panel stat-card">
                <div className="stat-number text-gradient">3+</div>
                <div className="stat-label">진행 햇수</div>
              </div>
              <div className="glass-panel stat-card">
                <div className="stat-number text-gradient">15+</div>
                <div className="stat-label">보유 프로젝트</div>
              </div>
              <div className="glass-panel stat-card">
                <div className="stat-number text-gradient">99%</div>
                <div className="stat-label">로컬 컨테이너화</div>
              </div>
              <div className="glass-panel stat-card">
                <div className="stat-number text-gradient">1.5k+</div>
                <div className="stat-label">커밋 수</div>
              </div>
            </div>
          </div>
        </section>

        {/* 기술 스택 섹션 */}
        <section id="skills">
          <h2 className="section-title">기술 스택</h2>
          <div className="skills-container">
            
            <div className="skills-category">
              <h3 className="category-title">Frontend</h3>
              <div className="skills-grid">
                <div className="skill-card">
                  <span className="skill-icon">⚛️</span>
                  <span className="skill-name">React</span>
                </div>
                <div className="skill-card">
                  <span className="skill-icon">🟦</span>
                  <span className="skill-name">TypeScript</span>
                </div>
                <div className="skill-card">
                  <span className="skill-icon">⚡</span>
                  <span className="skill-name">Vite</span>
                </div>
                <div className="skill-card">
                  <span className="skill-icon">🎨</span>
                  <span className="skill-name">Vanilla CSS</span>
                </div>
              </div>
            </div>

            <div className="skills-category">
              <h3 className="category-title">Backend & Database</h3>
              <div className="skills-grid">
                <div className="skill-card">
                  <span className="skill-icon">🟢</span>
                  <span className="skill-name">Node.js</span>
                </div>
                <div className="skill-card">
                  <span className="skill-icon">🐬</span>
                  <span className="skill-name">MySQL</span>
                </div>
                <div className="skill-card">
                  <span className="skill-icon">🐳</span>
                  <span className="skill-name">Docker</span>
                </div>
              </div>
            </div>

            <div className="skills-category">
              <h3 className="category-title">Tools & Architecture</h3>
              <div className="skills-grid">
                <div className="skill-card">
                  <span className="skill-icon">🐙</span>
                  <span className="skill-name">Git / GitHub</span>
                </div>
                <div className="skill-card">
                  <span className="skill-icon">🎛️</span>
                  <span className="skill-name">Container DevOps</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* 프로젝트 섹션 */}
        <section id="projects">
          <h2 className="section-title">프로젝트</h2>
          <div className="projects-grid">
            
            {/* 프로젝트 1 */}
            <div className="glass-panel project-card">
              <div className="project-img-wrapper">
                <img src="/project1.jpg" alt="AI Agent Platform" className="project-img" />
                <span className="project-badge">진행중</span>
              </div>
              <div className="project-info">
                <h3 className="project-title">AI Agent 협업 플랫폼</h3>
                <p className="project-desc">
                  여러 도메인 특화 AI 에이전트들이 상호 작용하여 대규모 개발 및 연구 태스크를 자율 수행할 수 있는 인터랙티브 협업 플랫폼입니다.
                </p>
                <div className="project-tags">
                  <span className="tag">React</span>
                  <span className="tag">TypeScript</span>
                  <span className="tag">WebSockets</span>
                </div>
                <div className="project-links">
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="project-link" id="link-proj1-git">
                    🔗 GitHub
                  </a>
                </div>
              </div>
            </div>

            {/* 프로젝트 2 */}
            <div className="glass-panel project-card">
              <div className="project-img-wrapper">
                <img src="/project2.jpg" alt="Docker-based Isolated DB System" className="project-img" />
                <span className="project-badge">완료</span>
              </div>
              <div className="project-info">
                <h3 className="project-title">Docker 기반 격리 DB 시스템</h3>
                <p className="project-desc">
                  로컬 호스트의 기존 DB 충돌(3306 포트)을 전면 해소하기 위해 독립된 Docker 가상 망 내에서 MySQL 8.0 클러스터를 구축하고 관리하는 자동화 도구입니다.
                </p>
                <div className="project-tags">
                  <span className="tag">Docker</span>
                  <span className="tag">MySQL</span>
                  <span className="tag">Shell Script</span>
                </div>
                <div className="project-links">
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="project-link" id="link-proj2-git">
                    🔗 GitHub
                  </a>
                </div>
              </div>
            </div>

            {/* 프로젝트 3 */}
            <div className="glass-panel project-card">
              <div className="project-img-wrapper">
                <img src="/project3.jpg" alt="Creative Interface Canvas" className="project-img" />
                <span className="project-badge">완료</span>
              </div>
              <div className="project-info">
                <h3 className="project-title">Creative Interface Canvas</h3>
                <p className="project-desc">
                  디자이너와 개발자를 위한 다이나믹 인터랙티브 캔버스로, 드래그앤드롭 및 유려한 베지에 애니메이션을 웹 상에서 고속으로 렌더링합니다.
                </p>
                <div className="project-tags">
                  <span className="tag">Vite</span>
                  <span className="tag">HTML5 Canvas</span>
                  <span className="tag">CSS3</span>
                </div>
                <div className="project-links">
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="project-link" id="link-proj3-git">
                    🔗 GitHub
                  </a>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* 방명록 섹션 */}
        <section id="guestbook">
          <h2 className="section-title">방명록</h2>
          <div className="guestbook-layout">
            
            {/* 작성 폼 */}
            <div className="glass-panel guestbook-form-panel">
              <form onSubmit={handleSubmitMessage}>
                <div className="form-group">
                  <label htmlFor="input-author" className="form-label">이름</label>
                  <input
                    type="text"
                    id="input-author"
                    className="form-input"
                    placeholder="이름을 입력하세요"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="textarea-message" className="form-label">메시지</label>
                  <textarea
                    id="textarea-message"
                    className="form-input"
                    placeholder="남길 메시지를 작성해 주세요"
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} id="btn-submit-message">
                  메시지 등록
                </button>
              </form>
            </div>

            {/* 목록 */}
            <div className="guestbook-list">
              {messages.length === 0 ? (
                <div className="no-messages">첫 번째 방명록을 작성해 보세요!</div>
              ) : (
                messages.map((msg) => (
                  <div className="guestbook-item" key={msg.id}>
                    <div className="guestbook-header">
                      <span className="guestbook-author">{msg.author}</span>
                      <span className="guestbook-date">{msg.date}</span>
                    </div>
                    <div className="guestbook-message">{msg.message}</div>
                  </div>
                ))
              )}
            </div>

          </div>
        </section>

      </main>

      {/* 푸터 영역 */}
      <footer>
        <div className="footer-content">
          <p className="footer-text">
            © {new Date().getFullYear()} 전제서. All rights reserved.
          </p>
          <div className="footer-socials">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" id="footer-github">GitHub</a>
            <a href="mailto:contact@example.com" id="footer-email">Email</a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
