import styles from "./Footer.module.css";

function Footer() {
    return (
        <footer className={styles.footer}>
            <div className="container">

                {/* TOPO */}
                <div className={styles.footerTop}>

                    {/* ESQUERDA */}
                    <div className={styles.footerLeft}>
                        <div className={styles.logo}>
              <span className="material-symbols-outlined">
                menu_book
              </span>
                            <h3>BOOK PLUS</h3>
                        </div>

                        <p className={styles.description}>
                            Sua livraria digital de confiança. Uma curadoria
                            minimalista das obras mais impactantes para o
                            seu crescimento.
                        </p>

                        <div className={styles.social}>
                            <span className="material-symbols-outlined">share</span>
                            <span className="material-symbols-outlined">favorite</span>
                        </div>
                    </div>

                    <div className={styles.linksGrid}>

                        <div>
                            <h4>Explorar</h4>
                            <a href="#">Lançamentos</a>
                            <a href="#">Mais Vendidos</a>
                            <a href="#">E-books</a>
                        </div>

                        <div>
                            <h4>Suporte</h4>
                            <a href="#">Ajuda</a>
                            <a href="#">Envios</a>
                            <a href="#">Trocas</a>
                        </div>

                        <div>
                            <h4>Institucional</h4>
                            <a href="#">Sobre Nós</a>
                            <a href="#">Contato</a>
                            <a href="#">Privacidade</a>
                        </div>

                    </div>
                </div>


                <div className={styles.divider}></div>


                <div className={styles.footerBottom}>
                    <span>© 2024 BOOK PLUS. Todos os direitos reservados.</span>

                    <span className={styles.dev}>
            Desenvolvido com <span className={styles.heart}>❤</span> em SENAI
          </span>
                </div>

            </div>
        </footer>
    );
}


export default Footer;