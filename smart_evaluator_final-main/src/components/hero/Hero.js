import React from 'react'
import './HeroStyles.css'
import accuracy_img from '../../assets/accuracy_img.jpg'
import handwriting from '../../assets/handwriting.jpg'
import time from '../../assets/time.jpg'
import sanju from '../../assets/sanju.jpg'
import Video from '../../assets/vid1.mp4'

function Hero() {
    return (
        <div className='hero'>
            <video autoPlay loop muted id='video'>
                <source src={Video} type='video/mp4' />
            </video>
            <div className="overlay"></div>
            <div className="content">
                <h1>SMART EVALUATOR</h1>
                <h2>Work Smart Not Hard</h2>
            </div>


            <div className='AboutUs'>
                <h1 className='About_detail'>INCREDIBLE FEATURES</h1>
            </div>


            <div className='card'>
                <div className="card-container">
                    <div className="image-container">
                        <img src={handwriting} alt='' />
                    </div>
                    <div className="card-content">
                        <div className="card-title">
                            <h3>HANDWRITING RECOGNITION</h3>
                        </div>
                        <div className="card-body">
                            <p>
                                Uses google vision api to recognize different types of students's handwriting  effeciently.
                                OCR helps to convert the handwritten text into digital readable text.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="card-container">
                    <div className="image-container">
                        <img src={accuracy_img} alt='' />
                    </div>
                    <div className="card-content">
                        <div className="card-title">
                            <h3>ACCURACY</h3>
                        </div>
                        <div className="card-body">
                            <p>
                                Compares each student's answer with the teacher's answers and gives the similarity ratio,
                                marks alloted to student for each question and the total marks very accurately.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="card-container">
                    <div className="image-container">
                        <img src={time} alt='' />
                    </div>
                    <div className="card-content">
                        <div className="card-title">
                            <h3>TIME MANAGEMENT</h3>
                        </div>
                        <div className="card-body">
                            <p>
                                Checking answer sheet by teacher manually is a very tedious job if
                                the number of students is very large. In such a case automating
                                the answer checking process would definitely prove to be time effecient.

                            </p>
                        </div>
                    </div>
                </div>

            </div>


            <div className='developers'>
                <h1 dev_details style={{font:'sans-serif'}}> DEVELOPERS</h1>
            </div>


            <div className='team'>
                <div className='body'>
                    <div className='box'>
                        <div className='content_sanju'>
                            {/* <img src={sanju} alt='' /> */}
                        </div>
                    </div>
                    <h3 className='team_name'>SANJANA RAWAT</h3>
                </div>

                <div className='body'>
                    <div className='box'>
                        <div className='content_neha'>
                            {/* <img src={sanju} alt='' /> */}

                        </div>
                    </div>
                    <h3 className='team_name'>NEHA L K</h3>
                </div>
                <div className='body'>
                    <div className='box'>
                        <div className='content_jaya'>
                            {/* <img src={sanju} alt='' /> */}
                        </div>
                    </div>
                    <h3 className='team_name'>S S JAYASHREE</h3>
                </div>
                <div className='body'>
                    <div className='box'>
                        <div className='content_nibha'>
                            {/* <img src={sanju} alt='' /> */}
                        </div>
                    </div>
                    <h3 className='team_name'>NIBHAN ADYANTHAYA</h3>
                </div>
            </div>



        </div>
    )
}

export default Hero