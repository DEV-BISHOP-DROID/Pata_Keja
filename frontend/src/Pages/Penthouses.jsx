function Penthouses(){

    return (
        <div>

            <section id="pent">

        <h2 >Penthouses For Rent</h2>

        <div className="container my-5 px-4">
          <div className="row row-cols-1 row-cols-md-3  g-4">
            <div className="col">
              <div className="card  h-100 w-100">
                <img
                  className="card-img-top"
                  src="Images/pent1.png"
                  alt="Card image"
                />
                <div className="card-body">
                  <h4 className="card-title">Sarova Stanely</h4>
                  <p className="card-text">
                    <ul>
                      <li>Location: Moi Avenue, Nairobi</li>
                      <li> Size : 50msq</li>
                      <li>specs: 2 bedroom all ensuit</li>
                     
                      <li>Rent: ksh 24,000/ Night</li>
                    </ul>
                  </p>
                  <a href="#" className="btn btn-success">
                    Contact Hotel
                  </a>
                </div>
              </div>
            </div>
            <div className="col">
              <div className="card h-100 w-100">
                <img
                  className="card-img-top"
                  src="Images/pent2.png"
                  alt="Card image"
                />
                <div className="card-body">
                  <h4 className="card-title"> Watamu Inn</h4>
                  <p className="card-text">
                    <ul>
                      <li>Location: Watamu,Malindi</li>
                      <li>Size: 50 msquared</li>
                      <li>Specs: 3 bedroom| 1 bathroom| Balcony</li>
                     
                      <li>Rent: ksh 28,000/Night</li>
                    </ul>
                  </p>
                  <a href="#" className="btn btn-success">
                    Contact Inn
                  </a>
                </div>
              </div>
            </div>

            <div className="col">
              <div className="card h-100 w-100 ">
                <img
                  className="card-img-top"
                  src="Images/pent3.png"
                  alt="Card image"
                />
                <div className="card-body">
                  <h4 className="card-title">Impala inn</h4>
                  <p className="card-text">
                    <ul>
                      <li>Location: Mambo Leo, Kisumu</li>
                      <li>Size: 50 msquared</li>
                      <li>Specs: 1 bedroom| Fully Furnished</li>
                      <li>Deposit: 25,000 refundable</li>                     
                      <li>Rent: ksh 55,000</li>
                    </ul>
                  </p>
                  <a href="#" className="btn btn-success">
                    Contact Agency
                  </a>
                </div>
              </div>       
            </div>
          </div>
        </div>
        </section>
        </div>
    );
}