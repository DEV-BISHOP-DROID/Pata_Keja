function How(){



    const headingStyles = {

        color: "white",
        fontWeight:"bold",
        fontSize:"30px"
    }

    const pStyles ={
        fontStyle: "italic"

    }

    const imgStyles ={

        height:"200px",
        width:"300px",
        borderradius:"10px"
    }
    return(

        <div>
            <h1 style={headingStyles}>How it works</h1>
            <img src="Images/house4.png" alt=""  style={imgStyles}/>
            <p style={pStyles}>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cupiditate eveniet sint laboriosam voluptate aut. Atque earum, quasi, animi illo iste, veritatis incidunt labore iure molestias obcaecati temporibus impedit optio recusandae.
            Mollitia obcaecati minima similique qui dolore, corporis nihil eligendi cumque labore excepturi et nisi ipsam sit optio facilis? Omnis ipsa ab, quia nisi corporis amet sapiente? Laudantium voluptatibus unde culpa.
            Iste sed expedita a numquam consectetur ducimus maiores soluta porro illo! Laboriosam expedita corporis reprehenderit? Tempora harum pariatur ex repudiandae quibusdam, optio laboriosam, provident, voluptatibus quam hic veniam maiores eaque.</p>
        </div>
    );


}
 export default How;