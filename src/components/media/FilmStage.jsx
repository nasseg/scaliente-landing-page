/**
 * The hero clip set in a lit frame, over a still band of dots that comes out from behind its top.
 * The film is the only thing that moves.
 */
export default function FilmStage({ children }) {
    return (
        <div className="relative isolate">
            <span aria-hidden="true" className="film-floor" />
            <div className="film-frame">{children}</div>
        </div>
    );
}
