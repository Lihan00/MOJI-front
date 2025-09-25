import LoginTest from "./../LoginTest/LoginTest";
import axios from "axios";
import {useState, useRef, useEffect} from "react";
import ListBoard from "../List/ListBoard";
import { useSelector } from "react-redux/es/exports";
import { useParams } from "react-router-dom"
import "./Search.css";
import Navbar from "../../components/common/Navbar/Navbar";
import SearchFilter from "./SearchFilter";

const TEXT = {
    ONLOAD: "불러오는 중...",
    LAST: "마지막 검색 결과입니다.",
    EXCEPTION: "모지를 불러오는 중 에러가 발생했습니다.",
    NO_RESULT: "검색 결과가 없습니다."
}

const Search = () => {
    const user = useSelector(state => state.user);
    const params = useParams();
    const listRef = useRef(null);
    const [list, setList] = useState([]);
    const [page, setPage] = useState(0);
    const [text ,setText] = useState(TEXT.NO_RESULT);
    const size = 3;
    const [filters, setFilters] = useState(0)
    const [cate, setCate] = useState(0);
    const [member, setMember] = useState(0);


    const [context, setContext] = useState("")
    const [filter, setFilter] = useState(1)

    const onScroll = () => {
        // onScroll 동작은 listRef 마운트 이후이기때문에 nullcheck 불필요
      console.log(listRef.current.scrollTop + listRef.current.clientHeight, listRef.current.scrollHeight);
        if(listRef.current.scrollTop + listRef.current.clientHeight + 3 >= listRef.current.scrollHeight) {
            fetchPage();
        }
      }

      const fetchPage = () => {
        console.log(context, page, size);
        if(context.trim() === "") {
          return;
        }
        if (filter === 1) {
          contact(`/bungae/search/title?keyword=${context}&page=${page}&size=${size}`)
        } else if (filter === 3) {
          contact(`/bungae/search/content?keyword=${context}&page=${page}&size=${size}`)
        } else if (filter === 4) {
          contact(`/bungae/search/nickname?keyword=${context}&page=${page}&size=${size}`)
        }
      }

      const onSearchClick = () => {
        if(cate !== 0 && member !== 0) {
          axios.get(`/profile/users/search?category=${cate}&keyword=${context}&minMembers=${member}`, { headers: { Authorization: `Bearer ${user.token}` } })
            .then((response) => {
              console.log(response.data)
              setList(response.data)
            })
            .catch((error) => console.log(error))
          return;
        } else {
          setPage(0);
          setList([]);
          fetchPage();
        }
      }
      
      const contact = (url) => {
        if(url === "") return
        axios.get(url)
          .then(function (response) {
            const newData = response.data.content;
            if(newData.length !== 0) {
              setPage(prev => prev+1);
  
              // 중복 id 제거
              const newList = [...list, ...newData];
              newList.filter(
                (arr, index, callback) => index === callback.findIndex(t=>t.id === arr.id)
              )
              setList(prev => [...prev, ...newData])
            } else {
              if(newData.length < size) {
                setText(TEXT.LAST)
              }
              if(list.length === 0) {
                setText(TEXT.NO_RESULT)
              } else {
                setText(TEXT.LAST);
              }
            }
          })
          .catch(function (error) {
              setText(TEXT.NO_RESULT);
              // TODO: 모지 생성 버튼 띄워주기
        })
      }

    /**
     * @param {KeyboardEvent<HTMLInputElement>} e
     */
    const onEnterKeyDown = (e) => {
      if(e.key === 'Enter') {
        onSearchClick();
      }
    }

    useEffect(() => {
      if(list.length === 0) {
        setText(TEXT.NO_RESULT)
      } else if(list.length < size) {
        setText(TEXT.LAST);
      } else if(list.length >= size) {
        setText(TEXT.ONLOAD);
      }
    }, [list]);

    const Filtering = () => {
      setFilters(1)
    }
    return (<>
        <LoginTest/>
        <div className="searchHeader">
          <input type="text" placeholder="검색어를 입력하세요."
                 onChange={(e) => setContext(e.target.value)}
                 onKeyDown={onEnterKeyDown}
                 className="searchInput">
          </input>
          <img className="searchBtn" src={"img/search2.png"} onClick={onSearchClick} alt="mojiType_icon"/>
        </div>
        <div className="searchFilterMenu">
          <select className="searchSelect"
                  onChange={(e) => {
                    setFilter(parseInt(e.target.value));
                    setPage(0);
                    setList([])
                  }
          }>
              <option value="1">제목</option>
              <option value="3">내용</option>
              <option value="4">작성자</option>
          </select>
          <div className="searchFilter" onClick={() => Filtering()}>필터링</div>
        </div>
        {filters === 0 && (
          <div className="list">
          <div className="mojilist" ref={listRef} onScroll={onScroll}>
              {list && list.map( (x, id) =>
                <ListBoard x={x} idx={id} key={id}/>
              )}
              <div className="listLoadText">{text}</div>
          </div>
          </div>
        )}
        {filters === 1 && (
          <div className="list">
          <div className="mojilist">
              {list && list.map( (x, id) =>
                <ListBoard x={x} idx={id} key={id}/>
              )}
          </div>
          </div>
        )}
      {filters === 1 && (
          <SearchFilter setFilters={setFilters} cate={cate} member={member} setCate={setCate} setMember={setMember}/>
        )}
      <Navbar/>
    </>)
}

export default Search;
