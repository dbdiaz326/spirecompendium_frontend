import {useState} from "react";
import { API_BASE_URL } from "../../../../config";
import "./EditDialog.css";

const EditDialog = (props) => {
    const [result, setResult] = useState("");
    const [prevSrc, setPrevSrc] = useState(
        `${API_BASE_URL}/images/${props.main_image}`
    );

    const uploadImage = (e) => {
        if(e.target.files[0]){
            setPrevSrc(URL.createObjectURL(e.target.files[0]));
        } else {
            setPrevSrc(`${API_BASE_URL}/images/${props.main_image}`);
        }
    };

    const onSubmit = async(e) => {
        e.preventDefault();
        setResult("Sending ...");

        const formData = new FormData(e.target);

        try {
            const response = await fetch(`${API_BASE_URL}/api/heroes/${props._id}`, {
                method:"PUT",
                body:formData
            });

            if(response.status === 200){
                props.updateHero(await response.json());
                props.closeDialog();
            } else {
                setResult(await response.text());
            }
        } catch(error){
            setResult("Error editing hero");
        }
    };

    return (
        <form id="edit-hero-form" onSubmit={onSubmit}>
            <h2>Edit Hero</h2>

            <p>
                <label htmlFor="name">Hero Name:</label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    defaultValue={props.title}
                    required
                    minLength="3"
                />
            </p>

            <p>
                <label htmlFor="description">Description:</label>
                <textarea
                    id="description"
                    name="description"
                    defaultValue={props.description}
                    required
                    minLength="3"
                ></textarea>
            </p>

            <p>
                <label htmlFor="emoji">Emoji:</label>
                <input
                    type="text"
                    id="emoji"
                    name="emoji"
                    defaultValue={props.emoji}
                    required
                />
            </p>

            <p>
                <label htmlFor="color">Card Color:</label>
                <select
                    id="color"
                    name="color"
                    defaultValue={props.color}
                    required
                >
                    <option value="ironclad-color">Red</option>
                    <option value="silent-color">Green</option>
                    <option value="defect-color">Blue</option>
                    <option value="watcher-color">Purple</option>
                </select>
            </p>

            <section>
                <p>
                    <img
                        id="img-prev"
                        src={prevSrc}
                        alt="Hero preview"
                    />
                </p>

                <p>
                    <label htmlFor="img">Select Image:</label>
                    <input
                        type="file"
                        id="img"
                        name="img"
                        accept="image/*"
                        onChange={uploadImage}
                    />
                </p>
            </section>

            <p>
                <button type="submit">Save Changes</button>
            </p>

            <p id="status-message">{result}</p>
        </form>
    );
};

export default EditDialog;