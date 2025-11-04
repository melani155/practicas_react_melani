// Main.jsx
import styles from './Main.module.css';

export function Main() {
    return (
        <main className={styles.main}>
            <section className={styles.hero}>
                <h2 style={{textAlign: 'center'}}>Esta es mi primer página con React</h2>
            </section>

            <div className={styles.grid}>
                <article className={styles.card}>
                    somos CECYTEM
                </article>
            </div>
        </main>
    );
}