import {NavLink} from "react-router-dom";

const DetailsDialog = (props) => {
    return (
        <>
            <h2>{props.title}</h2>

            <section id="edit-links">
                <a href="edit-link" onClick={props.showEdit}>Edit</a>
                <a href="delete-link" onClick={props.showDelete}>Delete</a>
            </section>

            <img src={props.src} alt={props.title} />
            <p>{props.description}</p>
            <p className="hero-dialog-emoji">{props.emoji}</p>

            {props.link && (
                <NavLink
                    className="hero-card-link"
                    to={props.link}
                    onClick={props.close_dialog}
                >
                    View Deck and Relics →
                </NavLink>
            )}
        </>
    );
};

export default DetailsDialog;