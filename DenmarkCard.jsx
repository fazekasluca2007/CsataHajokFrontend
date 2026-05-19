import React from 'react'
import { useNavigate } from 'react-router-dom';

export default function DenmarkCard({ denmark }) {
    const navigate = useNavigate();

    function Delete() {
        if (window.confirm("Biztos, hogy törölni szeretnéd?")) {
            fetch(`https://localhost:7074/api/Kimenet/KimenetTorles/Denmark Strait/${encodeURIComponent(denmark)}`, {
                method: "DELETE"
            })
                .then(response => {
                    if (response.ok) {
                        alert("Sikeres törlés!");
                        navigate("/csatahajok");
                    } else {
                        alert("Hiba a szerver oldalon: " + response.status);
                    }
                })
                .catch(function (error) {
                    console.error(error);
                })
        }
    }
    return (
        <div>
            <div class="card" style={{ width: "18rem" }}>
                <div class="card-body">
                    <h5 class="card-title">{denmark} <i class="bi bi-trash-fill" onClick={Delete}></i></h5>
                </div>
            </div>
        </div>
    )
}
