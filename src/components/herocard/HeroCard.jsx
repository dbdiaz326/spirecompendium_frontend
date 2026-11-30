import "./HeroCard.css";
import {useState} from "react";
import { API_BASE_URL } from "../../config";
import Dialog from "./dialog/Dialog";

const HeroCard = (props) => {
    const [showDialog, setShowDialog] = useState(false);
    const [hero, setHero] = useState({
        name:props.title,
        description:props.description,
        emoji:props.emoji,
        color:props.color,
        link:props.link,
        main_image:props.main_image
    });
    const [result, setResult] = useState("");

    const showDetails = () => {
        setShowDialog(true);
    };

    const hideDetails = () => {
        setShowDialog(false);
    };

    const updateHero = (hero) => {
        setHero(hero);
        setResult("Hero successfully edited");
    };

    const hideHero = () => {
        props.remove_hero_from_list(props._id);
    };

    return (
        <>
            <article className="hero-card">
                <div className={`hero-card-color ${hero.color}`}>
                    <img
                        className="hero-card-image"
                        src={`${API_BASE_URL}/images/${hero.main_image}`}
                        alt={hero.name}
                        onClick={showDetails}
                    />
                </div>
                <h3 className="hero-card-title">{hero.name}</h3>
                <p className="hero-card-text">{hero.description}</p>
                <p className="hero-card-emoji">{hero.emoji}</p>
                <button className="hero-card-link" onClick={showDetails}>
                    View Character →
                </button>
                <p className="hero-status">{result}</p>
            </article>

            {showDialog && <Dialog
                _id={props._id}
                title={hero.name}
                description={hero.description}
                emoji={hero.emoji}
                color={hero.color}
                link={hero.link}
                main_image={hero.main_image}
                src={`${API_BASE_URL}/images/${hero.main_image}`}
                updateHero={updateHero}
                hideHero={hideHero}
                close_dialog={hideDetails}
            />}
        </>
    );
};

export default HeroCard;