import css from "./Banner.module.css";

export default function Banner() {
    return (
        <section className={css.banner}>
            <div className={css.overlay}></div>

            <div className={css.content}>
                <span className={css.tag}>CURADORIA EXCLUSIVA</span>

                <h1>
                    Descubra seu <br />
                    <span>próximo capítulo.</span>
                </h1>

                <p>
                    Mergulhe em histórias que transformam. Explore nossa seleção
                    premium de obras clássicas e contemporâneas.
                </p>

                <div className={css.actions}>
                    <button className={css.primary}>Explorar catálogo</button>
                    <button className={css.secondary}>Ver promoções</button>
                </div>
            </div>
        </section>
    );
}