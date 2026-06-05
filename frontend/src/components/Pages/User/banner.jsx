import { Container } from "react-bootstrap"
import { Carousel } from "react-bootstrap"
function Banner(){
    return(
        <Container className='mb-4 mt-4' >
        <Carousel>
      <Carousel.Item>
       <img className="w-100 d-block"
          src="https://img.freepik.com/premium-photo/beauty-products-with-pink-flowers-soft-pink-background-cosmetic-skincare-products_656098-652.jpg?w=2000" alt="slide1" 
          height='500px'
          style={{
            objectFit:'cover',
            borderRadius:'20px'
          }}
          />
        
        <Carousel.Caption>
          <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img className="w-100 d-block"
         src="https://img.magnific.com/free-photo/flat-lay-natural-self-care-products-composition_23-2148990019.jpg" alt="side2"  
          height='500px'
          style={{
            objectFit:'cover',
            borderRadius:'20px'
          }}
          />
        
        <Carousel.Caption>
          <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
       <img className="w-100 d-block"
       src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e" alt="slide3"
        height='500px'
          style={{
            objectFit:'cover',
            borderRadius:'20px'
          }}
           />
        
        <Carousel.Caption>
          <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
    </Container>
    )
}
export default Banner