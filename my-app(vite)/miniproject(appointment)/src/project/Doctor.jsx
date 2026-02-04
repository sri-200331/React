
function Doctor(){

const doc=[{ id: 1, name: "Dr.Thia", specialist: "cardiologist" },
    { id: 2, name: "Dr.Thanvi", specialist: "pathologist" },
    { id: 3, name: "Dr.Aji", specialist: "dermatologist" },
    { id: 4, name: "Dr.Aksh", specialist: "pediatrician" }]
    return(
        <>
            <center>
                <table>
                    <thead>
                        <tr>
                            <th>id</th>
                            <th>name</th>
                            <th>specialist</th>
                        </tr>
                    </thead>
                    <tbody>
                        {doc.map((c)=>(
                            <tr key={c}>
                                <td>{c.id}</td>
                                <td>{c.name}</td>
                                <td>{c.specialist}</td>
                            </tr>

                        )
                        )}
                    </tbody>
                </table>
            </center>
        </>
    )
}
export default Doctor