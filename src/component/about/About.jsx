
 import React from 'react'

export default function About() {
  return (
    <div className="py-16 bg-white">
      <div className="container m-auto px-6 text-gray-600 md:px-12 xl:px-6">
        
        <div className="space-y-6 md:space-y-0 md:flex md:gap-6 lg:items-center lg:gap-12">
          
          {/* Image */}
          <div className="md:w-5/12 lg:w-5/12">
            <img
              src= "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600"
              alt="About us"
            />
          </div>

          {/* Content */}
          <div className="md:w-7/12 lg:w-6/12">
            
            <h2 className="text-2xl text-gray-900 font-bold md:text-4xl">
              We are building something amazing
            </h2>

            <p className="mt-6 text-gray-600">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. 
              Quisquam voluptatibus, quod, quia, voluptatum quibusdam 
              voluptas quae voluptatem quidem nemo explicabo.
            </p>

            <p className="mt-4 text-gray-600">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Nobis eligendi cumque quibusdam! Qui perferendis consequuntur 
              illo ab exercitationem reiciendis voluptate.
            </p>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="bg-orange-50 rounded-lg p-4 text-center">
                <h3 className="text-3xl font-bold text-orange-700">10+</h3>
                <p className="text-gray-600 mt-1">Years Experience</p>
              </div>
              <div className="bg-orange-50 rounded-lg p-4 text-center">
                <h3 className="text-3xl font-bold text-orange-700">500+</h3>
                <p className="text-gray-600 mt-1">Happy Clients</p>
              </div>
              <div className="bg-orange-50 rounded-lg p-4 text-center">
                <h3 className="text-3xl font-bold text-orange-700">50+</h3>
                <p className="text-gray-600 mt-1">Team Members</p>
              </div>
              <div className="bg-orange-50 rounded-lg p-4 text-center">
                <h3 className="text-3xl font-bold text-orange-700">1000+</h3>
                <p className="text-gray-600 mt-1">Projects Done</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}
 