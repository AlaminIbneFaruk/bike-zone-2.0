import React from 'react';

const SectionTitle = ({ title , subtitle }) => {
    return (
        <div className="text-center my-10 flex flex-col gap-5">
            <h2 className="text-3xl font-bold">
                <span className='text-primary'>{`---{`}</span>
                {`${title}`}
                <span className='text-primary'>{`}---`}</span>
                </h2>
            <p className="text-lg text-gray-600">{subtitle}</p> 
        </div>
    );
};

export default SectionTitle;