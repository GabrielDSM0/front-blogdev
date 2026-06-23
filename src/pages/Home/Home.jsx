import React, { useState } from 'react';
import styles from './Home.module.css';
import { userFetchDocuments } from '../../hooks/userFetchDocuments';
import loadingGif from '../../assets/Loading.gif';

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedPostId, setExpandedPostId] = useState(null);
  const { documents: posts, loading, error } = userFetchDocuments("posts");

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  // Filter posts in-memory to prevent complex composite index requirements in Firestore
  const filteredPosts = posts ? posts.filter((post) => {
    if (!searchQuery) return true;
    const term = searchQuery.toLowerCase().trim();
    const matchesTitle = post.title?.toLowerCase().includes(term);
    const matchesBody = post.body?.toLowerCase().includes(term);
    const matchesTags = post.tags?.some((tag) => tag.toLowerCase().includes(term));
    return matchesTitle || matchesBody || matchesTags;
  }) : [];

  return (
    <div className={styles.home}>
      <h1>Veja os nossos posts mais recentes</h1>
      <p>Compartilhe suas ideias e conecte-se com a comunidade</p>

      <form onSubmit={handleSubmit} className={styles.search_form}>
        <input
          type="text"
          placeholder="Busque por tags, título ou conteúdo..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="btn btn-dark">Buscar</button>
      </form>

      <div className={styles.posts_list}>
        {loading && (
          <div className={styles.loading_container}>
            <img src={loadingGif} alt="Carregando..." />
          </div>
        )}

        {error && <p className="error">Erro ao carregar posts: {error}</p>}

        {!loading && filteredPosts.length === 0 && (
          <div className={styles.no_posts}>
            <p>Não foram encontrados posts...</p>
          </div>
        )}

        {!loading && filteredPosts.map((post) => (
          <div key={post.id} className={styles.post_card}>
            {post.image && <img src={post.image} alt={post.title} className={styles.post_image} />}
            <h2>{post.title}</h2>
            <p className={styles.author}>Criado por: <strong>{post.createdBy || "Anônimo"}</strong></p>
            
            <p className={styles.body}>
              {expandedPostId === post.id 
                ? post.body 
                : `${post.body?.substring(0, 150) || ""}${post.body?.length > 150 ? "..." : ""}`
              }
            </p>

            <div className={styles.tags}>
              {post.tags?.map((tag) => (
                <span key={tag} className={styles.tag}>
                  #{tag}
                </span>
              ))}
            </div>

            <button 
              onClick={() => setExpandedPostId(expandedPostId === post.id ? null : post.id)} 
              className="btn btn-outline"
            >
              {expandedPostId === post.id ? "Fechar" : "Ler mais"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;