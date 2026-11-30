import "./DeleteDialog.css";
import {useState} from "react";
import { API_BASE_URL } from "../../../../config";

const DeleteDialog = (props) => {
    const [result, setResult] = useState("");

    const deleteHero = async() => {
        setResult("Sending ...");

        try {
            const response = await fetch(`${API_BASE_URL}/api/heroes/${props._id}`, {
                method:"DELETE"
            });

            if(response.status === 200){
                props.hideHero();
                props.closeDialog();
            } else {
                setResult(await response.text());
            }
        } catch(error){
            setResult("Error deleting hero");
        }
    };

    return (
        <>
            <h2>Delete Hero</h2>
            <p>Are you sure you want to delete {props.title}?</p>

            <section id="delete-buttons">
                <button onClick={deleteHero}>Yes</button>
                <button onClick={props.closeDialog}>No</button>
            </section>

            <p id="status-message">{result}</p>
        </>
    );
};

export default DeleteDialog;