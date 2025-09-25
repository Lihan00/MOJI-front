import SearchCategoryGrid from "./SearchCategoryGrid";
import { useState, useEffect } from "react";

const SearchFilter = ( props ) => {
    const handleRecruitingMembersChange = (e) => {
        props.setMember(e.target.value);
    };

    const Clear = () => {
        props.setFilters(0)
        props.setCate(0)
        props.setMember(0)
    }

    useEffect(() => {
        if (props.member === 0) {
            props.setMember(1)
        }
    }, []);

    return (
        <>
            <div className="searchFilterBack">
                <div className="searchFilterBody">
                    <SearchCategoryGrid cate={props.cate} setCate={props.setCate}/>
                    <div className="searchFilterminmember">최소 인원</div>
                    <select
                        className="searchFilterBodyInput"
                        defaultValue={props.member}
                        onChange={handleRecruitingMembersChange} // 변경된 부분: 변경 이벤트 핸들러
                    >
                        {/* 옵션 값은 1부터 10까지입니다. */}
                        {[...Array(10).keys()].map((num) => (
                        <option key={num + 1} value={(num + 1).toString()}>
                        {num + 1}
                        </option>
                        ))}
                    </select>
                    <div className="searchFilterButtonGroup">
                        <div className="searchFilterButton" onClick={() => props.setFilters(0)}>확인</div>
                        <div className="searchFilterButton" onClick={() => Clear()}>초기화</div>
                        <div className="searchFilterButton" onClick={() => props.setFilters(0)}>취소</div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SearchFilter;
