import React from "react";

export default function Item() {
  return (
    <div className="flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
      <div className="flex aspect-[500/325] items-center justify-center bg-gray-300 text-gray-500">
        500 x 325
      </div>
      <div className="flex-1 p-4 text-center">
        <h5 className="mb-2 text-xl font-medium text-gray-900">Card title</h5>
        <p className="text-gray-600">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente
          esse necessitatibus neque.
        </p>
      </div>
      <div className="border-t border-gray-200 bg-gray-50 p-3 text-center">
        <a
          href="#"
          className="inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
        >
          Find Out More!
        </a>
      </div>
    </div>
  );
}
