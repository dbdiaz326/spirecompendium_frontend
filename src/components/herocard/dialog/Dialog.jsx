import "./Dialog.css";
import {useState} from "react";
import DetailsDialog from "./details_dialog/DetailsDialog";
import EditDialog from "./edit_dialog/EditDialog";
import DeleteDialog from "./delete_dialog/DeleteDialog";

const Dialog = (props) => {
    const [showContent, setShowContent] = useState("details");

    const showEdit = (e) => {
        e.preventDefault();
        setShowContent("edit");
    };

    const showDelete = (e) => {
        e.preventDefault();
        setShowContent("delete");
    };

    return (
        <div id="hero-dialog" className="w3-modal">
            <div className="w3-modal-content">
                <div className="w3-container">
                    <span
                        className="dialog-close w3-button w3-display-topright"
                        onClick={props.close_dialog}
                    >
                        &times;
                    </span>
                </div>

                {showContent === "details" ? (
                    <DetailsDialog
                        title={props.title}
                        description={props.description}
                        emoji={props.emoji}
                        link={props.link}
                        src={props.src}
                        showEdit={showEdit}
                        showDelete={showDelete}
                        close_dialog={props.close_dialog}
                    />
                ) : showContent === "edit" ? (
                    <EditDialog
                        _id={props._id}
                        title={props.title}
                        description={props.description}
                        emoji={props.emoji}
                        color={props.color}
                        main_image={props.main_image}
                        updateHero={props.updateHero}
                        closeDialog={props.close_dialog}
                    />
                ) : (
                    <DeleteDialog
                        _id={props._id}
                        title={props.title}
                        hideHero={props.hideHero}
                        closeDialog={props.close_dialog}
                    />
                )}
            </div>
        </div>
    );
};

export default Dialog;