import css from "./Header.module.css";

export default function Header() {
    return (
        <header className={css.header}>


            <div className={css.logo}>
                <span className={css.icon}></span>
                <h1>BOOK PLUS</h1>
            </div>


            <div className={css.search}>
                <input
                    type="text"
                    placeholder="Encontre sua próxima leitura..."
                />
            </div>


            <nav className={css.menu}>
                <a href="#">Catálogo</a>
                <a href="#">Lançamentos</a>
                <a href="#">Mais vendidos</a>
                <button className={css.btn}>Login Admin</button>
            </nav>

        </header>
    );
}