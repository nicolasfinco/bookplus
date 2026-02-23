import styles from "./Cards.module.css";

function Cards() {
    return (
        <div className="col-6 col-md-4 col-lg-3 col-xl-2 mb-5">
            <div className={styles.bookCard}>

                <div className={styles.bookImageWrapper}>
                    <img
                        src="https://images.unsplash.com/photo-1544947950-fa07a98d237f"
                        alt="Livro"
                    />
                </div>

                <div className={styles.bookInfo}>
          <span className={styles.bookCategory}>
            Poesia
          </span>

                    <h6 className={styles.bookTitle}>
                        O Silêncio do Mar
                    </h6>

                    <p className={styles.bookAuthor}>
                        Helena Vasconcelos
                    </p>
                </div>

            </div>
        </div>
    );
}

export default Cards;