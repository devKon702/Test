function Constructor() {
  return (
    <div className="p-2 bg-gray-50 space-y-2 font-bold shadow-md">
      <p>Hướng Dẫn Di Chuyển</p>
      <div className="w-fit grid grid-cols-3 gap-1 mx-auto">
        <button className="col-start-2 bg-gray-200 rounded-md size-8 grid place-items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M13 18v-6h4l-5-6-5 6h4v6z"></path>
          </svg>
        </button>
        <button className="row-start-2 bg-gray-200 rounded-md size-8 grid place-items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="m6 12 6 5v-4h6v-2h-6V7z"></path>
          </svg>
        </button>
        <button className="row-start-2 bg-gray-200 rounded-md size-8 grid place-items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M16.29 10.79 13 14.09V6h-2v8.09l-3.29-3.3-1.42 1.42 5.71 5.7 5.71-5.7z"></path>
          </svg>
        </button>
        <button className="row-start-2 bg-gray-200 rounded-md size-8 grid place-items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M6 13h6v4l6-5-6-5v4H6z"></path>
          </svg>
        </button>
      </div>
      <div className="w-fit grid grid-cols-3 gap-1 text-xs mx-auto">
        <button className="col-start-2 bg-gray-200 rounded-md size-8 grid place-items-center">
          W
        </button>
        <button className="row-start-2 bg-gray-200 rounded-md size-8 grid place-items-center">
          A
        </button>
        <button className="row-start-2 bg-gray-200 rounded-md size-8 grid place-items-center">
          S
        </button>
        <button className="row-start-2 bg-gray-200 rounded-md size-8 grid place-items-center">
          D
        </button>
      </div>
    </div>
  );
}

export default Constructor;
