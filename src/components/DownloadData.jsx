import React from "react";

const DownloadData=() =>{
    const handleExport = (format) => {
        fetch(`http://localhost:8080/api/books/export?format=${encodeURIComponent(format)}`)
            .then(res => res.blob())
            .then(blob => {
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = format === "xml" ? "data.xml" : "data.json";
                a.click();
            });
    };

    return (
        <>
            <button onClick={() => handleExport("json")}>Eksport JSON</button>
            <button onClick={() => handleExport("xml")}>Eksport XML</button>
        </>
    );
}
export default DownloadData;