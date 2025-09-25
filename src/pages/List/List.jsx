import {useEffect, useRef, useState} from "react";
import axios from "axios";
import "./List.css";
import { useParams } from "react-router-dom"
import MainHeader from "../../components/Header/MainHeader/MainHeader";
import ListBoard from "./ListBoard";
import LoginTest from "./../LoginTest/LoginTest";

const TEXT = {
  ONLOAD: "불러오는 중...",
  LAST: "마지막 모지입니다!",
  EXCEPTION: "모지를 불러오는 중 에러가 발생했습니다.",
  FIRST: "아직 생성된 모지가 없습니다! 첫 모지를 만들어보세요!"
}

const List = () => {
    const params = useParams();
    const [list, setList] = useState([]);
    const [page, setPage] = useState(0);
    const [text ,setText] = useState(TEXT.ONLOAD);
    const size = 3;
    /**
     * @type {React.MutableRefObject<HTMLDivElement>}
     */
    const listRef = useRef(null);

  /**
   * 모지 리스트 스크롤시
   */
  const onScroll = () => {
      // onScroll 동작은 listRef 마운트 이후이기때문에 nullcheck 불필요
      if(listRef.current.scrollTop + listRef.current.clientHeight === listRef.current.scrollHeight) {
          fetchPage();
      }
    }

  /**
   * page변수와 카테고리로 모지 불러오기
   */
  const fetchPage = () => {
      console.log(page);
      const query = `page=${page}&size=${size}`
      const url = params.id === '6'
        ? `/bungae/card-small?${query}`
        : `/bungae/card-small/category/${params.id}?${query}`;
      
      axios.get(url)
        .then(function (response) {
          const newData = response.data.data;
          console.log(response.data.data)
          if(newData.length !== 0) {
            setPage(prev => prev+1);

            // 중복 id 제거
            const newList = [...list, ...newData];
            newList.filter(
              (arr, index, callback) => index === callback.findIndex(t=>t.id === arr.id)
            )
            setList(prev => [...prev, ...newData])
          } else {
            setText(TEXT.LAST);
          }
        })
        .catch(function (error) {
            setText(TEXT.FIRST);
            // TODO: 모지 생성 버튼 띄워주기
      })
    }

    useEffect(() => {
        fetchPage();
      },[]);

    return (
        <>
            <LoginTest/>
            <MainHeader/>
            <div className="list">
                <div className="listheader">
                    {params.id === '1' && <div className="listtitle">식사 모지</div>}
                    {params.id === '2' && <div className="listtitle">놀사람 모지</div>}
                    {params.id === '3' && <div className="listtitle">게임팟 모지</div>}
                    {params.id === '4' && <div className="listtitle">스터디 모지</div>}
                    {params.id === '5' && <div className="listtitle">기타 모지</div>}
                    {params.id === '6' && <div className="listtitle">전체 보기</div>}
                </div>
              <div className="mojilist" ref={listRef} onScroll={onScroll}>
                {list && list.map( (x, id) =>
                  <ListBoard x={x} idx={id} key={id}/>
                )}
                <div className="listLoadText">{text}</div>
              </div>
            </div>
        </>
    );
};

export default List;
