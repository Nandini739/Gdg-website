import React from 'react'
import Cards from './Cards'
import teamData from './team.json'

const Team = () => {
    const newTeam = teamData["Team 2026-27"]
    const organizers = newTeam.filter(member => member.role.includes("Organizer"))
    const members = newTeam.filter(member => !member.role.includes("Organizer"))

    return (
        <>
            <div className='container my-5'>
                <Cards session={"Team 2026-27 (Ongoing)"} teamData={organizers} />
                <Cards session={""} teamData={members} />
                <Cards session={"Team 2025-26"} teamData={teamData["Team 2025-26"]} />
                <Cards session={"Team 2024-25"} teamData={teamData["Team 2024-25"]} />
                <Cards session={"Team 2023-24"} teamData={teamData["Team 2023-24"]} />
                <Cards session={"Team 2022-23"} teamData={teamData["Team 2022-23"]} />
            </div>
        </>
    )
}

export default Team