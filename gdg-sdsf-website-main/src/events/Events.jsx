import React from 'react'
import events from './events.json'

const Events = () => {
    return (
        <div className='container my-5'>
            {events.map((event, index) => {
                return (
                    <div className="card my-5" key={index}>
                        {event.images && (
                            <div id={event.caraousel_id} className="carousel slide carousel-fade" data-bs-ride="carousel">
                                <div className="carousel-inner">
                                    {event.images.map((image, index2) => {
                                        return (
                                            <div className={index2 === 0 ? "carousel-item active" : "carousel-item"} key={index2}>
                                                <img src={image} className="d-block w-100" alt={`${event.title} photo ${index2 + 1}`} style={{ maxHeight: "450px", objectFit: "cover" }} />
                                            </div>
                                        )
                                    })}
                                </div>
                                <button className="carousel-control-prev" type="button" data-bs-target={`#${event.caraousel_id}`} data-bs-slide="prev">
                                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                                    <span className="visually-hidden">Previous</span>
                                </button>
                                <button className="carousel-control-next" type="button" data-bs-target={`#${event.caraousel_id}`} data-bs-slide="next">
                                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                                    <span className="visually-hidden">Next</span>
                                </button>
                            </div>
                        )}
                        <div className="card-body">
                            <h2 className="card-title">{event.title}</h2>
                            <h6 className="card-subtitle mb-2 text-body-secondary">{event.date}</h6>
                            <p className="card-text my-3" dangerouslySetInnerHTML={{ __html: event.description.replace(/\n/g, '<br>') }} />
                            <a href={event.link} className="card-link btn btn-primary">Learn more</a>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

export default Events