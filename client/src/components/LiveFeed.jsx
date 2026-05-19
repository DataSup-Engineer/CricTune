import React from 'react'

const highlightText = (text) => {
  let highlighted = text;
  
  if (text.toLowerCase().includes('six')) {
    highlighted = <span className="highlight-six">{text}</span>
  } else if (text.toLowerCase().includes('four')) {
    highlighted = <span className="highlight-four">{text}</span>
  } else if (text.toLowerCase().includes('out') || text.toLowerCase().includes('wicket')) {
    highlighted = <span className="highlight-wicket">{text}</span>
  }
  
  return highlighted;
}

export default function LiveFeed({ feed }) {
  if (feed.length === 0) {
    return (
      <div className="feed-container" style={{ justifyContent: 'center', alignItems: 'center', opacity: 0.5 }}>
        <p>Waiting for match simulation to start...</p>
      </div>
    )
  }

  return (
    <div className="feed-container">
      {feed.map((item, index) => (
        <div key={`${item.over}-${index}`} className="commentary-item">
          <div className="ball-badge">{item.over}</div>
          <div className="commentary-text">
            <strong>{item.bowler} to {item.batsman}, </strong>
            {highlightText(item.text)}
          </div>
        </div>
      ))}
    </div>
  )
}
