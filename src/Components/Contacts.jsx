import React from 'react'
function Contacts() {
  return (
    <div>
         <div className="contact">
            <div className="contact-content">
                <h1>Get In Touch</h1>
                <p>
                    Have a project in mind?Let's capture something beautiful together.
                </p>
                <form>
                  <input type="text"placeholder="Your Name"/>
                    <input type="email" placeholder="Your Email"/>
                    <textarea placeholder="Your Message" rows="5"></textarea>
                    <button type="submit"> Send Message</button>
                </form>
            </div>
        </div>
      
    </div>
  )
}

export default Contacts
