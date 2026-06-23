import React from 'react';
import styles from './Dashboard.module.css';
import { Link } from "react-router-dom";
import { useAuthValue } from "../../context/AuthContext";
import { userFetchDocuments } from "../../hooks/userFetchDocuments";
import { userDeleteDocument } from "../../hooks/userDeleteDocument";
import loadingGif from '../../assets/Loading.gif';

const Dashboard = () => {
  const { user } = useAuthValue();
  const uid = user ? user.uid : null;

  // Fetch only this user's posts
  const { documents: posts, loading } = userFetchDocuments("posts", null, uid);

  // Deletion logic
  const { deleteDocument } = userDeleteDocument("posts");

  return (
    <div className={styles.dashboard}>
      <h2>Dashboard</h2>
      <p>Gerencie as suas postagens</p>

      {loading && (
        <div className={styles.loading_container}>
          <img src={loadingGif} alt="Carregando..." />
        </div>
      )}

      {!loading && posts && posts.length === 0 && (
        <div className={styles.noposts}>
          <p>Não foram encontrados posts</p>
          <Link to="/post/create" className="btn">
            Criar primeiro post
          </Link>
        </div>
      )}

      {!loading && posts && posts.length > 0 && (
        <div className={styles.posts_container}>
          <div className={styles.post_header}>
            <span>Título</span>
            <span>Ações</span>
          </div>

          {posts.map((post) => (
            <div key={post.id} className={styles.post_row}>
              <p className={styles.post_title}>{post.title}</p>
              <div className={styles.actions}>
                <Link to="/" className="btn btn-outline">
                  Ver
                </Link>
                <button
                  onClick={() => deleteDocument(post.id)}
                  className="btn btn-outline"
                  style={{ marginLeft: '10px' }}
                >
                  Excluir
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;