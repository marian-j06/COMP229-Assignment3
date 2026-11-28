// All the requests to the backend for projects

// CREATE - add a project (Admin only, needs the token)
const create = async (credentials, project) => {
  try {
    let response = await fetch("/api/projects", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: "Bearer " + credentials.t,
      },
      body: JSON.stringify(project),
    });
    return response.json();
  } catch (err) {
    console.log(err);
  }
};

// LIST - get all projects (anyone)
const list = async (signal) => {
  try {
    let response = await fetch("/api/projects", {
      method: "GET",
      signal: signal,
    });
    return response.json();
  } catch (err) {
    console.log(err);
  }
};

// READ - get one project (anyone)
const read = async (params, signal) => {
  try {
    let response = await fetch("/api/projects/" + params.projectId, {
      method: "GET",
      signal: signal,
    });
    return response.json();
  } catch (err) {
    console.log(err);
  }
};

// UPDATE - change a project (Admin only, needs the token)
const update = async (params, credentials, project) => {
  try {
    let response = await fetch("/api/projects/" + params.projectId, {
      method: "PUT",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: "Bearer " + credentials.t,
      },
      body: JSON.stringify(project),
    });
    return response.json();
  } catch (err) {
    console.log(err);
  }
};

// DELETE - remove a project (Admin only, needs the token)
const remove = async (params, credentials) => {
  try {
    let response = await fetch("/api/projects/" + params.projectId, {
      method: "DELETE",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: "Bearer " + credentials.t,
      },
    });
    return response.json();
  } catch (err) {
    console.log(err);
  }
};

export { create, list, read, update, remove };