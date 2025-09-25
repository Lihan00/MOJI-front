import {useCallback, useState} from "react";
import {Mention, MentionsInput} from "react-mentions";
import messageRenderSuggestion from "../lib/RenderSuggestion";
import styled from "styled-components";

const AnnouncePageContainer = styled.div`
  position: absolute;
  display: flex;
  flex-direction: column;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background-color: white;
  z-index: 10;
`
const TitleInput = styled.input`
  padding: 12px 4px;
  position: relative;
  font-size: 1.125rem;
  height: 32px;
`

const ContentMentionsInput = styled(MentionsInput)`
  width: 100%;
  min-height: 320px;
  margin-bottom: 120px;
`
const SubmitContainer = styled.div`
  position: fixed;
  display: flex;
  flex-direction: column;
  bottom: 40px;
  width: 100%;
  justify-content: center;
  align-items: center;
`

const SubmitButton = styled.div`
  width: fit-content;
  color: white;
  padding: 8px 20px;
  background: #64B5FF;
  border-radius: 999px;
  margin: 4px 0;
`

const CancleButton = styled.div`
  width: fit-content;
  color: white;
  padding: 8px 20px;
  background: #ff5b4c;
  border-radius: 999px;
  margin: 4px 0;
`

const AnnouncePage = ({currentMember, submit, onCancel}) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const renderSuggestion = useCallback(messageRenderSuggestion, [currentMember]);

  const onKeyDown = (e) => {

  }

  const onSubmit = () => {
    // send notice message using json.
    const json = {title, content};
    const context = JSON.stringify(json);
    submit(context);

    // init values
    setTitle('');
    setContent('');
  }

  return <AnnouncePageContainer id={"announcePageContainer"}>
      <TitleInput type="text" placeholder="제목"
      value={title} onChange={e=>setTitle(e.target.value)}/>
    <div>
    </div>
    <div>
      <ContentMentionsInput
        placeholder={"내용을 입력하세요."}
        className="content"
        value={content}
        onKeyDown={onKeyDown}
        onChange={e=>setContent(e.target.value)}
        allowSuggestionsAboveCursor
      >
        <Mention
          markup={'@[__display__](__id__)'}
          displayTransform={(id, display)=>'@'+display}
          data={currentMember?.map(v=>({id:v.userId, display: v.username}))}
          appendSpaceOnAdd={true}
          renderSuggestion={renderSuggestion}
        />
      </ContentMentionsInput>
      <SubmitContainer>
        <SubmitButton onClick={onSubmit}>공지사항 등록하기</SubmitButton>
        <CancleButton onClick={onCancel}>취소</CancleButton>
      </SubmitContainer>
    </div>
  </AnnouncePageContainer>
}

export default AnnouncePage;