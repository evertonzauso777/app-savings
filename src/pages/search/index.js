import React, { useState, useEffect } from 'react';
import { Container, Table, Row, Col } from 'reactstrap';
import api from '../../service/api'

const Search = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [listSavings, setListSavings] = useState([]);
    const [nextPage, setNextPage] = useState(1);
    const [totalCount, setTotalCount] = useState(0);

    const [backPages, setBackPages] = useState(false);
    const [nextPages, setNextPages] = useState(false);


    useEffect(() => {
        let page = 1;

        fetchSavings({ page: page });
    }, [])

    const fetchSavings = ({ page }) =>
    {
        setIsLoading(true)
        api.get(`/savings?page=${page}`).then((data) => {
            bindData(data.data)
        })
    }

    const bindData = (data) => {

        const { items, page, size, total } = data

        const totalpages = Math.ceil(total / size);

        console.log(totalpages)

        if (page === 1) {
            setBackPages(false);
            setNextPages(true);
        } else if (page !== totalpages) {
            setBackPages(true);
            setNextPages(true);
        } else {
            setBackPages(true);
            setNextPages(false);
        }

        setTotalCount(total)
        setNextPage(page)

        setListSavings(items);
        setIsLoading(false);
    }

    const handleNextPage = () => {
        let page = parseInt(nextPage) + 1;
        setNextPage(page);
        fetchSavings({ page: page });
    };

    const handleBackPage = () => {
        let page = parseInt(nextPage) - 1;
        setNextPage(page);
        fetchSavings({ page: page });
    };

    return(
    <Container>

          {isLoading ? 
          (
            <div style={{ padding: '150px' }}>
                <div className="loader loader-margin"></div>
            </div>
            
          ) : (
           <>
            <div className="mb-3" style={{ fontSize: "14px" }}>
              <strong> Total {totalCount} </strong>
            </div>

             <React.Fragment>
        <Table>
            <thead>
                <tr>
                <th>
                    #
                </th>
                <th>
                    Data
                </th>
                <th>
                    Remuneração Adicional
                </th>
                <th>
                    Remuneração Básica
                </th>
                <th>
                    Remuneração Total
                </th>
                </tr>
            </thead>
            <tbody>
                {listSavings.map((savings) => {
                    return (
                        <tr key={savings.id}>
                            <th scope="row">{savings.id}</th>
                            <td>{savings.dataFim}</td>
                            <td>{savings.remuneracaoAdicional_Atual}</td>
                            <td>{savings.remuneracaoBasica_Atual}</td>
                            <td>{savings.remuneracaoTotal_Atual}</td>
                        </tr>

                    )
                })}
            </tbody>
        </Table>
        <Row>
            <Col sm={4} style={{ textAlign: "left" }}>
            {backPages && (
                <label
                className="button-search"
                onClick={() => handleBackPage()}
                >
                <strong>{"< Voltar"}</strong>
                </label>
            )}
            </Col>
            <Col sm={4} style={{ textAlign: "center", fontSize: "14px" }}>
                <strong> Página {nextPage} </strong>
            </Col>
            <Col sm={4} style={{ textAlign: "right" }}>
            {nextPages && (
                <label
                className="button-search"
                onClick={() => handleNextPage()}
                >
                <strong>{"Avançar >"}</strong>
                </label>
            )}
        </Col>
        </Row> 
            
        </React.Fragment>
        </>
        )}
    </Container>
    )
}

export default Search;