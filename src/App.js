import React, { Component } from "react";
import "./App.css";
import profileImage from "./Lionel_Messi_NE_Revolution_Inter_Miami_7.9.25-178.jpg";

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      person: {
        fullName: "Lionel Messi",
        bio: "Argentinian professional footballer and eight-time Ballon d'Or winner, widely considered one of the greatest players of all time. Known for his incredible dribbling, vision, and goal-scoring ability.",
        imgSrc: profileImage,
        profession: "Professional Footballer",
      },
      shows: false,
      timeSinceMounted: 0,
    };
    
    this.interval = null;
  }

  componentDidMount() {
    // Timer that counts seconds since component was mounted
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        timeSinceMounted: prevState.timeSinceMounted + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    // Clean up interval when component is removed
    if (this.interval) {
      clearInterval(this.interval);
    }
  }

  formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
  };

  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  };

  render() {
    const { person, shows, timeSinceMounted } = this.state;

    return (
      <div className="App">
        <div className="container">
          <h1 className="title">React Class Component & State</h1>

          <div className="timer-section">
            <span className="timer-icon">⏱️</span>
            <span className="timer-text">
              Time since mounted: <strong>{this.formatTime(timeSinceMounted)}</strong>
            </span>
          </div>

          <button className="toggle-btn" onClick={this.toggleShow}>
            {shows ? "🙈 Hide Profile" : "👁️ Show Profile"}
          </button>

          <div className={`profile-container ${shows ? "show" : ""}`}>
            {shows && (
              <div className="profile-card">
                <div className="profile-image-wrapper">
                  <img
                    src={person.imgSrc}
                    alt={person.fullName}
                    className="profile-image"
                  />
                </div>
                <h2 className="profile-name">{person.fullName}</h2>
                <p className="profile-profession">{person.profession}</p>
                <p className="profile-bio">{person.bio}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
}

export default App;
