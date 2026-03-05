import React, { useState } from "react";
import accordionData from "../data/AccordianData";
import '../CSS/Accordian.css';

function Accordian() {

    const [selected, setSelected] = useState(null);
    const [enableMultiSelection, setEnableMultiSelectionSet] = useState(false);
    const [selectedItem, setSelectedItem] = useState([]);



    function handleselection(id) {
        setSelected(id === selected ? null : id);
    }

    function handleMultiSelection(id) {
        let copyMulti = [...selectedItem];
        const findIndexOfCurrentId = copyMulti.indexOf(id)
        if (findIndexOfCurrentId === -1) copyMulti.push(id)
        else copyMulti.splice(findIndexOfCurrentId, 1)
        setSelectedItem(copyMulti);

    }

    return (
        <div className="wrapper">
            <button onClick={() => setEnableMultiSelectionSet(!enableMultiSelection)}>enable multi selection</button>
            <div className="accordian">
                {accordionData && accordionData.length > 0 ?
                    accordionData.map(dataItem => {
                        return (
                            <div className="item" key={dataItem.id}>

                                <div className="title" onClick={() =>
                                    enableMultiSelection
                                        ? handleMultiSelection(dataItem.id)
                                        : handleselection(dataItem.id)
                                }>
                                    <h3>{dataItem.title}</h3><span>+</span>
                                </div>
                                {
                                    (enableMultiSelection
                                        ? selectedItem.includes(dataItem.id)
                                        : selected === dataItem.id)
                                    &&
                                    (<div className="content">
                                        <p>{dataItem.content}</p>
                                    </div>)
                                }
                            </div>
                        )
                    })
                    : <div>np data found !!!</div>
                }

            </div>

        </div>
    );
}

export default Accordian;