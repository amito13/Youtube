import React, { useEffect, useState } from 'react'
import './Video.css'

const Video = () => {
    const [videoData, setVideoData] = useState([])

    useEffect(() => {
        let mounted = true

        const fetchData = async () => {
            try {
                const response = await fetch(import.meta.env.VITE_YOUTUBE)
                const data = await response.json()
                if (!mounted) return
                setVideoData(data?.data?.data ?? [])
            } catch (error) {
                // Keep a single, clear place to inspect fetch errors
                // Consider showing a UI error state instead of console in future
                // eslint-disable-next-line no-console
                console.error('Error fetching video data:', error)
            }
        }

        fetchData()

        return () => {
            mounted = false
        }
    }, [])

    if (!videoData || videoData.length === 0) {
        return <div>Loading videos…</div>
    }

    return (
        <div className="video-list container">
            {videoData.map((video) => {
                const id = video.items.id
                const snippet = {...video.items.snippet, ...video.snippet}
                const title = video.items.snippet.title 
                const thumb =
                    snippet.thumbnails?.medium?.url || snippet.thumbnails?.default?.url || ''

                const channel = snippet.channelTitle || video.items.snippet.channelTitle || 'Unknown'
                const views = video.items.statistics?.viewCount

                return (
                    <article className="video-item" key={id}>
                        <div className="thumb">{thumb && <img src={thumb} alt={title} />}</div>
                        <div className="meta">
                            <h3 className="title">{title}</h3>
                            <div className="sub">{channel} • {views ? `${views} views` : '—'}</div>
                        </div>
                    </article>
                )
            })}
        </div>
    )
}

export default Video
