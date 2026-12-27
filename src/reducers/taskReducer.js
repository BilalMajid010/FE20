export const initialState = {
    tasks: [
        {
            id: 1,
            title: "Learn React",
            description: "Understand React fundamentals",
            status: "In Progress",
            priority: "High"
        },
        {
            id: 2,
            title: "Complete FE20",
            description: "Build task management application",
            status: "Pending",
            priority: "High"
        },
        {
            id: 3,
            title: "Practice JavaScript",
            description: "Practice array methods and functions",
            status: "Completed",
            priority: "Medium"
        },
        {
            id: 4,
            title: "Learn CSS",
            description: "Practice Flexbox and Grid",
            status: "Pending",
            priority: "Low"
        }
    ],
    filter: "All",
    error: ""
};

export const actionTypes = {
    ADD_TASK: "ADD_TASK",
    UPDATE_TASK: "UPDATE_TASK",
    DELETE_TASK: "DELETE_TASK",
    CHANGE_STATUS: "CHANGE_STATUS",
    CHANGE_PRIORITY: "CHANGE_PRIORITY",
    SET_FILTER: "SET_FILTER",
    SET_ERROR: "SET_ERROR",
    CLEAR_ERROR: "CLEAR_ERROR"
};

export function taskReducer(state, action) {
    switch (action.type) {
        case actionTypes.ADD_TASK:
            return {
                ...state,
                tasks: [...state.tasks, action.payload],
                error: ""
            };

        case actionTypes.UPDATE_TASK:
            return {
                ...state,
                tasks: state.tasks.map(task =>
                    task.id === action.payload.id
                        ? {
                            ...task,
                            title: action.payload.title,
                            description: action.payload.description
                        }
                        : task
                ),
                error: ""
            };

        case actionTypes.DELETE_TASK:
            return {
                ...state,
                tasks: state.tasks.filter(
                    task => task.id !== action.payload
                )
            };

        case actionTypes.CHANGE_STATUS:
            return {
                ...state,
                tasks: state.tasks.map(task =>
                    task.id === action.payload.id
                        ? {
                            ...task,
                            status: action.payload.status
                        }
                        : task
                )
            };

        case actionTypes.CHANGE_PRIORITY:
            return {
                ...state,
                tasks: state.tasks.map(task =>
                    task.id === action.payload.id
                        ? {
                            ...task,
                            priority: action.payload.priority
                        }
                        : task
                )
            };

        case actionTypes.SET_FILTER:
            return {
                ...state,
                filter: action.payload
            };

        case actionTypes.SET_ERROR:
            return {
                ...state,
                error: action.payload
            };

        case actionTypes.CLEAR_ERROR:
            return {
                ...state,
                error: ""
            };

        default:
            return state;
    }
}