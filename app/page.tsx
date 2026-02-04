"use client";
import { useEffect, useState } from "react";
import TableComp from "./components/TableComp";

export default function Home() {
  type CompanyType = {
    name: string;
    catchPhrase: string;
    bs: string;
  };

  type UserType = {
    id: number;
    name: string;
    email: string;
    phone: string;
    company: CompanyType;
  };
  const [search, setSearch] = useState<string>("");
  const [tableDat, setTableDat] = useState<Array<UserType>>([]);
  const [filteredTableDat, setFilteredTableDat] = useState<Array<UserType>>([]);

  console.log("sssssss", filteredTableDat);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      const data = await res.json();
      setTableDat(data);
    };
    fetchData();
  }, []);

  const searchFunc = () => {
    const companyNames = tableDat.filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase()),
    );
    setFilteredTableDat(companyNames);
  };

  const searchFuncClr = () => {
    setSearch("");
    setFilteredTableDat([]);
  };

  return (
    <div
      style={{
        backgroundColor: "white",
        width: "100%",
        height: "100vh",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
      }}
    >
      {/* // Navbar */}
      <div
        style={{
          height: "100px",
          width: "100%",
          borderColor: "#D3D3D3",
          borderWidth: "1px",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          padding: "10px",
          borderRadius: "5px",
          backgroundColor: "#f4e4c0",
          boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.2)",
        }}
      >
        <div
          style={{
            width: "10%",
            height: "30px",
            borderColor: "#D3D3D3",
            borderWidth: "1px",
            borderRadius: "5px",
            textAlign: "center",
          }}
        >
          logo
        </div>
        <div style={{ width: "80%", gap: "10px", display: "flex" }}>
          <input
            style={{
              borderColor: "#b0aeae",
              borderWidth: "1px",
              borderRadius: "5px",
            }}
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value.toString())}
          ></input>
          <button
            style={{
              background: "#36304a",
              color: "white",
              padding: "5px",
              borderRadius: "5px",
            }}
            onClick={() => {
              searchFunc();
            }}
          >
            Search
          </button>
          <button
            style={{
              background: "#36304a",
              color: "white",
              padding: "5px",
              borderRadius: "5px",
            }}
            onClick={() => {
              searchFuncClr();
            }}
          >
            Clear
          </button>
        </div>
        <div
          style={{
            height: "50px",
            width: "50px",
            borderRadius: "50%",
            borderColor: "black",
            borderWidth: "1px",
            justifyContent: "center",
            alignItems: "center",
            display: "flex",
            backgroundColor: "#36304a",
            color: "white",
          }}
        >
          A
        </div>
      </div>
      {/* body */}
      <div
        style={{
          padding: "10px",
          width: "100%",
          borderColor: "#D3D3D3",
          height: "90vh",
          borderWidth: "1px",
          borderRadius: "5px",
          backgroundColor: "#f4e4c0",
        }}
      >
        {/* heading */}
        <div style={{ fontWeight: "bold", fontSize: "20px" }}>
          Users Directory
        </div>
        {/* table */}
        <table
          style={{
            width: "100%",
            borderWidth: "1px",
            borderColor: "#D3D3D3",
            borderStyle: "solid",
            marginTop: "10px",
            borderRadius: "10px",
            boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.2)",
            borderCollapse: "separate",
            borderSpacing: "0",
            backgroundColor: "white",
          }}
        >
          <thead>
            <tr>
              <th
                style={{
                  width: "10%",
                  backgroundColor: "#36304a",
                  color: "white",
                  padding: "10px",
                  borderRadius: "10px 0 0 0",
                }}
              >
                id
              </th>
              <th
                style={{
                  width: "10%",
                  backgroundColor: "#36304a",
                  color: "white",
                }}
              >
                Name
              </th>
              <th
                style={{
                  width: "10%",
                  backgroundColor: "#36304a",
                  color: "white",
                }}
              >
                Email
              </th>
              <th
                style={{
                  width: "10%",
                  backgroundColor: "#36304a",
                  color: "white",
                }}
              >
                Phone
              </th>
              <th
                style={{
                  width: "10%",
                  backgroundColor: "#36304a",
                  color: "white",
                  borderRadius: "0 10px 0 0",
                }}
              >
                Company name
              </th>
            </tr>
          </thead>
          <tbody>
            {/* <tr>
              <td style={{ width: "10%", textAlign: "center", padding: "5px" }}>
                1
              </td>
              <td style={{ width: "10%", textAlign: "center", padding: "5px" }}>
                shamil
              </td>
              <td style={{ width: "10%", textAlign: "center", padding: "5px" }}>
                shamil@gmail
              </td>
              <td style={{ width: "10%", textAlign: "center", padding: "5px" }}>
                123545
              </td>
              <td style={{ width: "10%", textAlign: "center", padding: "5px" }}>
                Company A
              </td>
            </tr> */}

            {/* <TableComp
              filteredTableDat={filteredTableDat}
              tableDat={tableDat}
            /> */}

            {filteredTableDat.length > 0
              ? filteredTableDat.map((dat: UserType) => {
                  return (
                    <tr key={dat.id}>
                      <td
                        style={{
                          width: "10%",
                          textAlign: "center",
                          padding: "10px",
                        }}
                      >
                        {dat.id}
                      </td>
                      <td
                        style={{
                          width: "10%",
                          textAlign: "center",
                          padding: "10px",
                        }}
                      >
                        {dat.name}
                      </td>
                      <td
                        style={{
                          width: "10%",
                          textAlign: "center",
                          padding: "10px",
                        }}
                      >
                        {dat.email}
                      </td>
                      <td
                        style={{
                          width: "10%",
                          textAlign: "center",
                          padding: "10px",
                        }}
                      >
                        {dat.phone}
                      </td>
                      <td
                        style={{
                          width: "10%",
                          textAlign: "center",
                          padding: "10px",
                        }}
                      >
                        {dat.company?.name || ""}
                      </td>
                    </tr>
                  );
                })
              : tableDat.map((dat: UserType) => {
                  return (
                    <tr key={dat.id}>
                      <td
                        style={{
                          width: "10%",
                          textAlign: "center",
                          padding: "10px",
                        }}
                      >
                        {dat.id}
                      </td>
                      <td
                        style={{
                          width: "10%",
                          textAlign: "left",
                          padding: "10px",
                          alignContent: "center",
                        }}
                      >
                        {dat.name}
                      </td>
                      <td
                        style={{
                          width: "10%",
                          textAlign: "center",
                          padding: "10px",
                        }}
                      >
                        {dat.email}
                      </td>
                      <td
                        style={{
                          width: "10%",
                          textAlign: "center",
                          padding: "10px",
                        }}
                      >
                        {dat.phone}
                      </td>
                      <td
                        style={{
                          width: "10%",
                          textAlign: "center",
                          padding: "10px",
                        }}
                      >
                        {dat.company?.name || ""}
                      </td>
                    </tr>
                  );
                })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
