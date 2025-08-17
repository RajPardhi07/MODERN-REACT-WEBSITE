import React from 'react'

const FooterSection = () => {
    return (
        <section className='footer-section'>

            <img src="/images/footer-dip.png" alt="img"
                className='w-full object-cover -translate-y-1'
            />


            <div className='2xl:h-[110vh] bg-amber-200 relative md:pt-[20vh] pt-[10vh]'>
                <div className='overflow-hidden z-10'>
                    <h1 className='general-title text-center text-milk py-5'>
                        #CHUGRESPONSIBLY
                    </h1>

                </div>
            </div>

            {/* {isMobile ? (

            ) : (
                < video
                src="/videos/splash.mp4"
                autoPlay
                
                
                />
            )} */}


        </section>
    )
}

export default FooterSection