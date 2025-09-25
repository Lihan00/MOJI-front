import React, {useCallback} from "react";

const messageRenderSuggestion = (suggestion,
                                 search,
                                 highlightedDisplay,
                                 index,
                                 focus) => {
  return (
    <div className="member" key={index}>
      <div className="profile"/>
      <div className="username">
        {highlightedDisplay}
      </div>
    </div>
  )
}

export default messageRenderSuggestion;