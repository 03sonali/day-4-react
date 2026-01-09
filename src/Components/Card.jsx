const Card = (result) => {
    let total = result.math+result.eng+result.bio+result.phy+result.sci;
    let per = (total / 5);
        return (

            <>
                <tr className="table">
                    <td>{result.name}</td>
                    <td>{result.lname}</td>
                    <td>{result.math}</td>
                    <td>{result.eng}</td>
                    <td>{result.bio}</td>
                    <td>{result.phy}</td>
                    <td>{result.sci}</td>
                    <td>{total}</td>
                    <td>{per}</td>
                </tr>
            </>
        );
}

export default Card;