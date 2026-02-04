import React from "react";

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

function TableComp(filteredTableDat: Array<UserType>, tableDat: Array<UserType>) {
  return (
    <table
      style={{
        width: "100%",
        borderWidth: "1px",
        borderColor: "black",
        borderStyle: "solid",
        marginTop: "10px",
      }}
    >
      <thead>
        <tr>
          <th
            style={{
              width: "10%",
              borderColor: "black",
              borderWidth: "1px",
            }}
          >
            id
          </th>
          <th
            style={{
              width: "10%",
              borderColor: "black",
              borderWidth: "1px",
            }}
          >
            Name
          </th>
          <th
            style={{
              width: "10%",
              borderColor: "black",
              borderWidth: "1px",
            }}
          >
            Email
          </th>
          <th
            style={{
              width: "10%",
              borderColor: "black",
              borderWidth: "1px",
            }}
          >
            Phone
          </th>
          <th
            style={{
              width: "10%",
              borderColor: "black",
              borderWidth: "1px",
            }}
          >
            Company name
          </th>
        </tr>
      </thead>
      <tbody>
        {filteredTableDat.length > 0
          ? filteredTableDat.map((dat: UserType) => {
              return (
                <tr key={dat.id}>
                  <td
                    style={{
                      width: "10%",
                      textAlign: "center",
                      padding: "5px",
                    }}
                  >
                    {dat.id}
                  </td>
                  <td
                    style={{
                      width: "10%",
                      textAlign: "center",
                      padding: "5px",
                    }}
                  >
                    {dat.name}
                  </td>
                  <td
                    style={{
                      width: "10%",
                      textAlign: "center",
                      padding: "5px",
                    }}
                  >
                    {dat.email}
                  </td>
                  <td
                    style={{
                      width: "10%",
                      textAlign: "center",
                      padding: "5px",
                    }}
                  >
                    {dat.phone}
                  </td>
                  <td
                    style={{
                      width: "10%",
                      textAlign: "center",
                      padding: "5px",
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
                      padding: "5px",
                    }}
                  >
                    {dat.id}
                  </td>
                  <td
                    style={{
                      width: "10%",
                      textAlign: "center",
                      padding: "5px",
                    }}
                  >
                    {dat.name}
                  </td>
                  <td
                    style={{
                      width: "10%",
                      textAlign: "center",
                      padding: "5px",
                    }}
                  >
                    {dat.email}
                  </td>
                  <td
                    style={{
                      width: "10%",
                      textAlign: "center",
                      padding: "5px",
                    }}
                  >
                    {dat.phone}
                  </td>
                  <td
                    style={{
                      width: "10%",
                      textAlign: "center",
                      padding: "5px",
                    }}
                  >
                    {dat.company?.name || ""}
                  </td>
                </tr>
              );
            })}
      </tbody>
    </table>
  );
}

export default TableComp;

// TableComp.propTypes = {
//   filteredTableDat: PropTypes.array.isRequired,
//   tableDat: PropTypes.array.isRequired,
// };
